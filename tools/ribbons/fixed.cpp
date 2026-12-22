// Offline position-based cloth solver. Compile with c++ -std=c++17 -O3 drop.cpp -o drop
// ./drop [path for an optional animation cache] > settled.json
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <vector>
#include <array>
using namespace std;
struct V {
 double x,y,z;
 V operator+(V v)const{return {x+v.x,y+v.y,z+v.z};}
 V operator-(V v)const{return {x-v.x,y-v.y,z-v.z};}
 V operator*(double k)const{return {x*k,y*k,z*k};}
 double dot(V v)const{return x*v.x+y*v.y+z*v.z;}
 double len()const{return sqrt(dot(*this));}
};
constexpr int N=48,W=10,n=(N+1)*(W+1);
struct Release{int kind;double length,width,x,y,yaw,roll,drift,side,twist;};
// y before camera compression. All strips start with a straight vertical centreline.
// Only the position and orientation of the grip are prescribed.
Release stock[]={
 {0,387,92,759,925,0,-0.20,37,34,0.45},
 {1,402,99,764,876,102,0.01,0,25,-0.65},
 {2,362,69,814,949,95,0.13,-20,-41,0.76},
 {0,394,96,795,916,-75,0.16,33,33,-0.72},
 {1,387,91,774,911,-28,0.07,31,-30,0.91},
 {2,360,61,774,863,191,0.17,24,-40,-0.97}};
struct Link{int a,b; double length,k;};
struct Contact{int i,j;};
V p[6*n],prevPos[n];
int nextIndex[6*n],cells[128*128*96];
int cell(V a){return int(a.x/13)+128*(int(a.y/13)+128*int((a.z+26)/13));}
int main(int argc,char**argv){
 FILE* movie=argc>1?fopen(argv[1],"wb"):nullptr;
 printf("[");
 for(int id=0;id<6;id++){
  auto s=stock[id];int start=id*n;
  auto it=[](int i,int j){return i*(W+1)+j;};
  double angle=s.yaw*M_PI/180;
  auto pos=[&](int i,int j,double t,double h){
   double u=double(i)/N, w=(double(j)/W-.5)*s.width*(s.kind==2?1-.64*u:1-.025*cos(2*M_PI*u));
   double a=angle+t*s.twist,dx=s.drift*t,dy=s.side*t;
   V axis={cos(a),sin(a),0},across={-sin(a)*cos(s.roll),cos(a)*cos(s.roll),sin(s.roll)};
   return V{s.x,s.y,h-s.length*u}+axis*dx+V{-sin(a),cos(a),0}*dy+across*w;
  };
  double top=0;for(int k=0;k<start;k++)top=max(top,p[k].z);
  double h0=s.length+top+32,h1=top*.67+53;
  vector<Link> links;vector<Contact> hits;
  V *v=p+start;
  for(int i=0;i<=N;i++)for(int j=0;j<=W;j++){
    int a=it(i,j);
    prevPos[a]=v[a]=pos(i,j,0,h0);
    auto add=[&](int b,double k){links.push_back({a,b,(v[a]-v[b]).len(),k});};
    if(i)add(it(i-1,j),.98);
    if(j)add(it(i,j-1),.96);
    if(i&&j)add(it(i-1,j-1),.78);
    if(i&&j<W)add(it(i-1,j+1),.78);
    if(i>1)add(it(i-2,j),.49);
    if(j>1)add(it(i,j-2),.53);
    if(i>3)add(it(i-4,j),s.kind==2?.16:.12);
    if(j>3)add(it(i,j-4),.10);
  }
  fill(begin(cells),end(cells),-1);
  for(int k=0;k<start;k++){int b=cell(p[k]);nextIndex[k]=cells[b];cells[b]=k;}
  constexpr int lowering=300,F=450;
  bool contact[n]={};
  for(int frame=0;frame<F;frame++){
    double t=min(1.,frame/double(lowering));bool held=frame<lowering;
    for(int i=0;i<n;i++){
      V vel=(v[i]-prevPos[i])*(contact[i]?.53:.957);
      prevPos[i]=v[i];v[i]=v[i]+vel;v[i].z-=.215;
      contact[i]=false;
    }
    hits.clear();int bins[n];
    for(int i=0;i<n;i++){
     int b=bins[i]=cell(v[i]);
     for(int dx=-1;dx<=1;dx++)for(int dy=-1;dy<=1;dy++)for(int dz=-1;dz<=1;dz++)
      for(int j=cells[b+dx+dy*128+dz*128*128];j!=-1;j=nextIndex[j]){
       if(j>=start&&abs(i/11-(j-start)/11)<=2)continue;
       V d=v[i]-p[j];if(d.dot(d)<166)hits.push_back({i,j});
      }
     nextIndex[start+i]=cells[b];cells[b]=start+i;
    }
    for(int i=n-1;i>=0;i--)cells[bins[i]]=nextIndex[start+i];
    for(int step=0;step<14;step++){
      for(int k=0;k<int(links.size());k++){
       auto l=links[(step&1)?links.size()-1-k:k];
       V d=v[l.a]-v[l.b];double r=d.len();if(r<1e-8)continue;
       V corr=d*(.5*l.k*(1-l.length/r));
       v[l.a]=v[l.a]-corr;v[l.b]=v[l.b]+corr;
      }
      for(auto h:hits){
        V d=v[h.i]-p[h.j];double r=d.len();if(r>=9.4||r==0)continue;
        V corr=d*((9.4/r-1)*(h.j<start?1:.5));v[h.i]=v[h.i]+corr;
        if(h.j>=start)p[h.j]=p[h.j]-corr;else contact[h.i]=true;
      }
      for(int i=0;i<n;i++)if(v[i].z<1.8){v[i].z=1.8;contact[i]=true;}
      // Release the corners early so the strip hangs from a central grip.
      if(held)for(int j=0;j<=W;j++)if(frame<5||abs(j-W/2)<=2)v[j]=pos(0,j,t,h0+(h1-h0)*t);
    }
    if(movie&&frame%5==0)fwrite(v,sizeof(V),n,movie);
  }
  double len=0,peak=0;
  for(int i=1;i<=N;i++)len+=(v[it(i,5)]-v[it(i-1,5)]).len();
  // Resolve residual strain about the centre of mass, then check contacts
  // against settled strips and the board once more before freezing this mesh.
  V mid={0,0,0};for(int i=0;i<n;i++)mid=mid+v[i]*(1./n);
  double dz=-1e6;
  for(int i=0;i<n;i++){
   v[i]=mid+(v[i]-mid)*(s.length/len);
   dz=max(dz,1.8-v[i].z);
   for(int j=0;j<start;j++){
    V d=v[i]-p[j];double h=8.9*8.9-d.x*d.x-d.y*d.y;
    if(h>0 && d.z>=0)dz=max(dz,sqrt(h)-d.z);
   }
  }
  for(int i=0;i<n;i++)v[i].z+=dz;
  fprintf(stderr,"final z correction %.3f  ",dz);
  printf("%s[",id?",":"");
  for(int i=0;i<n;i++){peak=max(peak,v[i].z);printf("%s[%.5f,%.5f,%.5f]",i?",":"",v[i].x,v[i].y,v[i].z);}
  printf("]");fprintf(stderr,"%d length %.3f / %.0f height %.2f\n",id,len,s.length,peak);
 }
 printf("]\n");if(movie)fclose(movie);
}
