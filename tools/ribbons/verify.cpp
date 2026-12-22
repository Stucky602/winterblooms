#define main solvecloth
#include "drop.cpp"
#undef main
V cross(V a,V b){return {a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
struct T{int i[3];double l,r,b,t,a,f;};
bool hit(V a,V b,T y){
 V o=p[y.i[0]],e=p[y.i[1]]-o,f=p[y.i[2]]-o,d=b-a,h=cross(d,f);
 double det=e.dot(h);if(abs(det)<1e-8)return false;
 V s=a-o;double u=s.dot(h)/det;if(u<0||u>1)return false;
 V q=cross(s,e);double v=d.dot(q)/det,w=f.dot(q)/det;
 return v>=0&&u+v<=1&&w>1e-7&&w<.9999999;
}
int main(int argc,char**argv){
 if(argc!=2)return 2; FILE *fin=fopen(argv[1],"rb");if(!fin)return 2;int errors=0,total=0,inter=0;
 for(int k=0;k<batches;k++)for(int frame=0;frame<90;frame++){
 int count=ends[k]*n;
 if(fread(p,sizeof(V),count,fin)!=size_t(count))return 1;
 vector<T> m;
 for(int i=0;i<count;i++)if(i%n<528&&i%11<10)for(int v:{1,11}){
   V a=p[i],b=p[i+v],c=p[i+12];
   m.push_back({{i,i+v,i+12},min({a.x,b.x,c.x}),max({a.x,b.x,c.x}),min({a.y,b.y,c.y}),max({a.y,b.y,c.y}),min({a.z,b.z,c.z}),max({a.z,b.z,c.z})});
 }
 sort(m.begin(),m.end(),[](T a,T b){return a.l<b.l;});
 bool fail=false;
 for(int i=0;i<int(m.size());i++)for(int j=i+1;j<int(m.size())&&m[j].l<=m[i].r;j++){
 auto &a=m[i],&b=m[j];
 if(b.b>a.t||a.b>b.t||b.a>a.f||a.a>b.f)continue;
 bool close=false;for(int x:a.i)for(int y:b.i)if(x==y)close=true;if(close)continue;
 for(int z=0;z<3;z++)if(hit(p[a.i[z]],p[a.i[(z+1)%3]],b)||hit(p[b.i[z]],p[b.i[(z+1)%3]],a)){
 if(!fail&&errors<10)printf("drop %d frame %d face %d %d\n",k,frame,a.i[0],b.i[0]);
 fail=true;total++;if(a.i[0]/n!=b.i[0]/n)inter++;break;
 }
 }
 if(fail)errors++;
 }
 printf("%d frames, %d frames with any crossings, %d triangle pairs, %d between different strips\n",batches*90,errors,total,inter);
 return errors>0;
}
