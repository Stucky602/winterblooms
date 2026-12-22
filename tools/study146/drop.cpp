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
V p[6*n],prevPos[6*n];
int nextIndex[6*n],cells[128*128*96];
int cell(V a){return int(a.x/13)+128*(int(a.y/13)+128*int((a.z+26)/13));}
// Position-based Coulomb friction. Cancel the relative travel at a resting
// contact. Above the slip threshold, cap the correction by normal travel.
V stick(V move, V normal, double depth, double mu){
 V slide=move-normal*move.dot(normal);
 double r=slide.len();
 return r<=mu*depth?slide:slide*(.72*mu*depth/r);
}
#ifndef BOARD
#define BOARD .48
#endif
#ifndef SKIN
#define SKIN .36
#endif
int main(int argc,char**argv){
 FILE* movie=argc>1?fopen(argv[1],"wb"):nullptr; if(argc>1&&!movie)return 2;
 // Reuse the absolute grip positions of v1.4.5 even when the new pile is taller.
 const double referenceHeight[]={0,38.539567363016857,39.581856016445499,46.14826975999442,63.501135983460081,71.628914270883001};
 vector<Link> links;
 vector<Contact> hits;
 bool contact[6*n]={};
 fill(begin(cells),end(cells),-1);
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
  double top=referenceHeight[id];
  double h0=s.length+top+32,h1=top*.67+53;
  const int count=start+n;
  V *v=p+start;
  for(int i=0;i<=N;i++)for(int j=0;j<=W;j++){
    int a=it(i,j);
    prevPos[start+a]=v[a]=pos(i,j,0,h0);
    auto add=[&](int b,double k){links.push_back({a+start,b+start,(v[a]-v[b]).len(),k});};
    if(i)add(it(i-1,j),.98);
    if(j)add(it(i,j-1),.96);
    if(i&&j)add(it(i-1,j-1),.78);
    if(i&&j<W)add(it(i-1,j+1),.78);
    if(i>1)add(it(i-2,j),.49);
    if(j>1)add(it(i,j-2),.53);
    if(i>3)add(it(i-4,j),s.kind==2?.16:.12);
    if(j>3)add(it(i,j-4),.10);
  }
  constexpr int lowering=300,F=450;
  // No stage freezes a deposited sheet. All nodes and their previous
  // positions persist. Gravity and board friction apply to the entire stack.
  for(int frame=0;frame<F;frame++){
    double t=min(1.,frame/double(lowering));bool held=frame<lowering;
    for(int i=0;i<count;i++){
      V vel=(p[i]-prevPos[i])*(contact[i]?.53:.957);
      prevPos[i]=p[i];p[i]=p[i]+vel;p[i].z-=.215;
      contact[i]=false;
    }
    hits.clear();int bins[6*n];
    for(int i=0;i<count;i++){
     int b=bins[i]=cell(p[i]);
     for(int dx=-1;dx<=1;dx++)for(int dy=-1;dy<=1;dy++)for(int dz=-1;dz<=1;dz++)
      for(int j=cells[b+dx+dy*128+dz*128*128];j!=-1;j=nextIndex[j]){
       if(i/n==j/n&&abs(i/11-j/11)<=2)continue;
       V d=p[i]-p[j];if(d.dot(d)<166)hits.push_back({i,j});
      }
     nextIndex[i]=cells[b];cells[b]=i;
    }
    for(int i=count-1;i>=0;i--)cells[bins[i]]=nextIndex[i];
    for(int step=0;step<14;step++){
      for(int k=0;k<int(links.size());k++){
       auto l=links[(step&1)?links.size()-1-k:k];
       V d=p[l.a]-p[l.b];double r=d.len();if(r<1e-8)continue;
       V corr=d*(.5*l.k*(1-l.length/r));
       p[l.a]=p[l.a]-corr;p[l.b]=p[l.b]+corr;
      }
      for(auto h:hits){
        #ifdef GHOST_LAST
        if(id==5 && h.i>=start && h.j<start)continue;
        #endif
        V d=p[h.i]-p[h.j];double r=d.len();if(r>=9.4||r==0)continue;
        V normal=d*(1./r);
        V rel=d-(prevPos[h.i]-prevPos[h.j]);
        V corr=(normal*(9.4-r)-stick(rel,normal,9.4-r,SKIN))*.5;
        p[h.i]=p[h.i]+corr;
        p[h.j]=p[h.j]-corr;
        if(h.i/n!=h.j/n)contact[h.j]=contact[h.i]=true;
      }
      for(int i=0;i<count;i++)if(p[i].z<1.8){p[i]=p[i]-stick(p[i]-prevPos[i],{0,0,1},1.8-p[i].z,BOARD);p[i].z=1.8;contact[i]=true;}
      // Release the corners early so the strip hangs from a central grip.
      if(held)for(int j=0;j<=W;j++)if(frame<5||abs(j-W/2)<=2)v[j]=pos(0,j,t,h0+(h1-h0)*t);
    }
    if(movie&&frame%5==0)fwrite(p,sizeof(V),count,movie);
  }
 }
 // Correct residual strain only after the last release. Alternate stock
 // length, board and inter-sheet distance constraints on the entire pile.
 for(int iter=0;iter<240;iter++){
   for(int id=0;id<6;id++){
     V *v=p+id*n;
     V mid={0,0,0};for(int i=0;i<n;i++)mid=mid+v[i]*(1./n);
     double len=0;
     for(int i=1;i<=N;i++)len+=(v[11*i+5]-v[11*i-6]).len();
     for(int i=0;i<n;i++)v[i]=mid+(v[i]-mid)*(stock[id].length/len);
   }
   int bins[6*n];
   for(int i=0;i<6*n;i++){
     int b=bins[i]=cell(p[i]);
     for(int dx=-1;dx<=1;dx++)for(int dy=-1;dy<=1;dy++)for(int dz=-1;dz<=1;dz++)
      for(int j=cells[b+dx+dy*128+dz*128*128];j!=-1;j=nextIndex[j]){
       if(i/n==j/n&&abs(i/11-j/11)<=2)continue;
       V d=p[i]-p[j];double r=d.len();
       if(r<8.9&&r>0){V corr=d*((8.9/r-1)*.5);p[i]=p[i]+corr;p[j]=p[j]-corr;}
      }
     nextIndex[i]=cells[b];cells[b]=i;
   }
   for(int i=6*n-1;i>=0;i--){p[i].z=max(p[i].z,1.8);cells[bins[i]]=nextIndex[i];}
 }
 for(int id=0;id<6;id++){
  V *v=p+id*n; double peak=0,len=0;
  for(int i=1;i<=N;i++)len+=(v[11*i+5]-v[11*i-6]).len();
  printf("%s[",id?",":"");
  for(int i=0;i<n;i++){peak=max(peak,v[i].z);printf("%s[%.5f,%.5f,%.5f]",i?",":"",v[i].x,v[i].y,v[i].z);}
  printf("]");fprintf(stderr,"%d length %.3f / %.0f height %.2f\n",id,len,stock[id].length,peak);
 }
 printf("]\n");if(movie)fclose(movie);return 0;
}
