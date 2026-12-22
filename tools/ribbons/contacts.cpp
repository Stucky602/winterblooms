#define main dropsolver
#include "drop.cpp"
#undef main
int main(int argc,char **argv){
 if(argc!=2)return 1;
 FILE *in=fopen(argv[1],"rb");if(!in)return 1;
 for(int b=0;b<batches;b++){
 int start=b?ends[b-1]:0,end=ends[b],active=0;
 double movement=0;vector<V> initial;
 for(int frame=0;frame<90;frame++){
 if(fread(p,sizeof(V),end*n,in)!=end*n)return 1;
 if(frame==0)initial.assign(p,p+start*n);
 bool touching=false;
 for(int i=start*n;i<(end-1)*n&&!touching;i++)for(int j=(i/n+1)*n;j<end*n;j++){
 V d=p[i]-p[j];if(d.dot(d)<9.41*9.41){touching=true;break;}
 }
 active+=touching;
 if(frame==89)for(int i=0;i<start*n;i++)movement=max(movement,(p[i]-initial[i]).len());
 }
 if(!active||(b&&movement==0))return 1;
 printf("Group %d, %d simultaneous slices, in-group contact in %d samples. Earlier pile maximum displacement %.2f.\n",b+1,end-start,active,movement);
 }
}
