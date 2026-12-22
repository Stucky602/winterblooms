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
 {0,387,92,884,911,83,0.035,-23,-19,0.64},
 {1,402,99,884,911,83,0.055,-23,-19,0.64},
 {2,362,69,884,911,83,0.075,-23,-19,0.64},
 {0,394,96,951,908,-40,-0.065,37,-28,-0.48},
 {1,387,91,951,908,-40,-0.045,37,-28,-0.48},
 {2,360,61,927,849,141,0.045,-14,-21,0.43},
 {0,399,99,927,849,141,0.065,-14,-21,0.43},
 {1,409,102,915,896,12,0.035,33,24,0.51},
 {2,356,71,915,896,12,0.055,33,24,0.51},
 {0,405,101,915,896,12,0.075,33,24,0.51},
 {1,413,104,978,956,130,0.045,-49,-2,0.63},
 {2,365,72,978,956,130,0.065,-49,-2,0.63},
 {0,401,100,885,820,-43,-0.075,42,22,-0.69},
 {1,409,103,885,820,-43,-0.055,42,22,-0.69},
 {2,367,70,885,820,-43,-0.035,42,22,-0.69}};
struct Grip { double across,along; int delay; };
const Grip grip[]={
 {-15,-10,0},
 {0,0,0},
 {15,10,0},
 {-7.5,-5,0},
 {7.5,5,10},
 {-7.5,-5,0},
 {7.5,5,0},
 {-15,-10,0},
 {0,0,10},
 {15,10,20},
 {-7.5,-5,0},
 {7.5,5,0},
 {-15,-10,0},
 {0,0,10},
 {15,10,20}};
constexpr int ends[]={3,5,7,10,12,15};
constexpr int batches=sizeof(ends)/sizeof(ends[0]);
constexpr int strips=sizeof(stock)/sizeof(stock[0]);
struct Link{int a,b; double length,k;};
struct Contact{int i,j;};
V p[strips*n],prevPos[strips*n];
int nextIndex[strips*n],cells[128*128*96];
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
 vector<Link> links;
 vector<Contact> hits;
 bool contact[strips*n]={};
 fill(begin(cells),end(cells),-1);
 printf("[");
 for(int group=0;group<batches;group++){
  const int first=group?ends[group-1]:0,last=ends[group],count=last*n;
  double top=0;
  for(int j=0;j<first*n;j++)top=max(top,p[j].z);
  // A handful hangs from neighboring points. As the grip turns, the
  // separation turns with it. Only the top edge follows this motion.
  auto pos=[&](int id,int i,int j,int frame){
   const auto &s=stock[id];const auto &g=grip[id];double angle=s.yaw*M_PI/180;
   double t=min(1.,frame/double(300+g.delay));
   double h=(s.length+top+33)*(1.-t)+(top*.79+59)*t;
   double u=double(i)/N, w=(double(j)/W-.5)*s.width*(s.kind==2?1-.64*u:1-.025*cos(2*M_PI*u));
   double a=angle+t*s.twist,dx=s.drift*t,dy=s.side*t;
   V axis={cos(a),sin(a),0},across={-sin(a)*cos(s.roll),cos(a)*cos(s.roll),sin(s.roll)};
   return V{s.x,s.y,h-s.length*u}+axis*(dx+g.across)+V{-sin(a),cos(a),0}*dy+across*(w+g.along);
  };
  for(int id=first;id<last;id++){
  auto s=stock[id];int start=id*n;
  auto it=[](int i,int j){return i*(W+1)+j;};
  V *v=p+start;
  for(int i=0;i<=N;i++)for(int j=0;j<=W;j++){
    int a=it(i,j);
    prevPos[start+a]=v[a]=pos(id,i,j,0);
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
  }
  constexpr int F=450;
  // No stage freezes a deposited sheet. All nodes and their previous
  // positions persist. Gravity and board friction apply to the entire stack.
  for(int frame=0;frame<F;frame++){
    for(int i=0;i<count;i++){
      V vel=(p[i]-prevPos[i])*(contact[i]?.53:.957);
      prevPos[i]=p[i];p[i]=p[i]+vel;p[i].z-=.215;
      contact[i]=false;
    }
    hits.clear();int bins[strips*n];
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
      for(int id=first;id<last;id++)if(frame<300+grip[id].delay)
       for(int j=0;j<=W;j++)if(frame<5||abs(j-W/2)<=2)p[id*n+j]=pos(id,0,j,frame);
    }
    if(movie&&frame%5==0)fwrite(p,sizeof(V),count,movie);
  }
 }
 // Correct residual strain only after the last release. Alternate stock
 // length, board and inter-sheet distance constraints on the entire pile.
 for(int iter=0;iter<600;iter++){
   // Keep gravity active during the strain correction. Let the projected
   // mesh resettle instead of leaving subpixel gaps above the board.
   for(int j=0;j<strips*n;j++)p[j].z-=iter<400?.004:.00005;
   for(int id=0;id<strips;id++){
     V *v=p+id*n;
     V mid={0,0,0};for(int i=0;i<n;i++)mid=mid+v[i]*(1./n);
     double len=0;
     for(int i=1;i<=N;i++)len+=(v[11*i+5]-v[11*i-6]).len();
     for(int i=0;i<n;i++)v[i]=mid+(v[i]-mid)*(stock[id].length/len);
   }
   int bins[strips*n];
   for(int i=0;i<strips*n;i++){
     int b=bins[i]=cell(p[i]);
     for(int dx=-1;dx<=1;dx++)for(int dy=-1;dy<=1;dy++)for(int dz=-1;dz<=1;dz++)
      for(int j=cells[b+dx+dy*128+dz*128*128];j!=-1;j=nextIndex[j]){
       if(i/n==j/n&&abs(i/11-j/11)<=2)continue;
       V d=p[i]-p[j];double r=d.len();
       if(r<8.9&&r>0){V corr=d*((8.9/r-1)*.5);p[i]=p[i]+corr;p[j]=p[j]-corr;}
      }
     nextIndex[i]=cells[b];cells[b]=i;
   }
   for(int i=strips*n-1;i>=0;i--){p[i].z=max(p[i].z,1.8);cells[bins[i]]=nextIndex[i];}
 }
 for(int id=0;id<strips;id++){
  V *v=p+id*n; double peak=0,len=0;
  for(int i=1;i<=N;i++)len+=(v[11*i+5]-v[11*i-6]).len();
  printf("%s[",id?",":"");
  for(int i=0;i<n;i++){peak=max(peak,v[i].z);printf("%s[%.5f,%.5f,%.5f]",i?",":"",v[i].x,v[i].y,v[i].z);}
  printf("]");fprintf(stderr,"%d length %.3f / %.0f height %.2f\n",id,len,stock[id].length,peak);
 }
 printf("]\n");if(movie)fclose(movie);return 0;
}
