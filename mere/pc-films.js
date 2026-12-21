// Original miniature stage. Coordinates 480 × 200, all poses seekable by time.
function storybook(){
let g,t,v;
const gold='#ffc554',ink='#513423',paper='#fff3cf',teal='#286e65',coral='#d96345',tau=2*Math.PI,
 sin=Math.sin,cos=Math.cos,abs=Math.abs,cl=x=>Math.max(0,Math.min(1,x)),smooth=x=>(x=cl(x),x*x*(3-2*x)),mix=(a,b,k)=>a+(b-a)*k,
 a=(l,r)=>smooth((t-l)/(r-l)),on=(l,r,w=.65)=>a(l,l+w)*(1-a(r-w,r)),w=(period=3,phase=0)=>sin(tau*t/period+phase),
 each=(n,f)=>{for(let i=0;i<n;i++)f(i)},wave=(i,n=5)=>w(n,i*.77);
function pose(keys,time=t){
 let i=1;while(i<keys.length-1&&time>keys[i][0])i++;
 const A=keys[i-1],B=keys[i],C=keys[i-2]||A,D=keys[i+1]||B;
 const u=cl((time-A[0])/(B[0]-A[0]));
 return A.slice(1).map((x,j)=>{
  const b=B[j+1],c=C[j+1],d=D[j+1];
  return mix(x,b,smooth(u))+u*(1-u)*((b-x)*(x-c)>0?(1-u)*(b-c)*.38:0)-u*u*(1-u)*((d-b)*(b-x)>0?(d-x)*.38:0);
 });
}
function at(x,y,k,r,draw,ky=k){
 if(!k||!ky)return;
 g.save();g.translate(x,y);g.rotate(r*Math.PI/180);g.scale(k,ky);draw();g.restore()
}
function fade(n,fn){if(n<=0)return;g.save();g.globalAlpha*=cl(n);fn();g.restore()}
function paint(m,f,b,h){if(f){g.fillStyle=f;g.fill(m)}if(b){g.strokeStyle=b;g.lineWidth=h;g.stroke(m)}}
const paths=new Map();
function p(d,f,b=ink,h=1.7){let m=paths.get(d);if(!m){m=new Path2D(d);if(paths.size<2500)paths.set(d,m)}paint(m,f,b,h)}
function e(x,y,r,s,c,b=null,h=1.55){const m=new Path2D();m.ellipse(x,y,Math.max(0,r),Math.max(0,s),0,0,tau);paint(m,c,b,h)}
function dot(x,y,r,c,b=null,h=1.6){e(x,y,r,r,c,b,h)}
function rect(x,y,L,H,R,c,b=ink,h=1.65){let m=new Path2D();m.roundRect(x,y,L,H,R);paint(m,c,b,h)}
function line(x,y,X,Y,c=ink,h=1.7){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=c;g.lineWidth=h;g.stroke()}
function grad(y,Y,c,d){let m=g.createLinearGradient(0,y,0,Y);m.addColorStop(0,c);m.addColorStop(1,d);return m}
function glow(x,y,r,c='#ffe081'){const m=g.createRadialGradient(x,y,0,x,y,r);m.addColorStop(0,c+'db');m.addColorStop(1,c+'00');dot(x,y,r,m)}
function ground(x,y,R){e(x,y,R,5,'#5527143b');e(x,y,R*.7,3,'#3b20162b')}
function sky(c,d){rect(-2,-2,484,204,0,grad(0,200,c,d),null)}
function spark(x,y,k=1,c='#ffefae'){at(x,y,k,0,()=>p('M0-9Q1-1 7 0Q1 1 0 9Q-1 1-7 0Q-1-1 0-9',c,null))}
function party(x,y,r,start,end){
 const k=on(start,end,.9);
 if(k)each(11,i=>{const q=tau*i/11+.28*t,z=r*(.65+.3*a(start,end)+.14*wave(i));spark(x+cos(q)*z,y+sin(q)*z*.73,k*(.76+.47*wave(i,1.7)))})
}
function motes(c='#fff5c1'){each(24,i=>fade(.36+.28*wave(i,4+i%3),()=>dot((i*83+32)%477+5*wave(i,9),(i*67+11)%166+7*wave(i,8),.65+i%3*.35,c)))}
function face(x,y,k=1,look=0,happy=0,oh=0,blink=0,eye=1){
 at(x,y,k,0,()=>{
 const shut=blink||abs(w(5.1,.13))>.997;
 for(let d of [-1,1]){
  const X=12*d;
  e(X*1.36,6,4.7,2.7,'#f38067ad');
  if(shut||happy>.45)at(X,0,1,0,()=>p('M-4 2Q0-4 4 2',null,'#42271e',2.4));
  else{const m=X+look*2.1;e(m,0,3.6*eye,4.9*eye,'#38261f');dot(m-1,-1.8,1.48*eye,'#fffdf4');dot(m+1.4,2, .76,'#f5ca85')}
 }
 if(oh>.42)e(0,4,2.9,3.65,'#713d28');else p('M-3 4Q0 8 3 4',null,'#613829',1.6);
 })
}
function star(x,y,k=1,r=0,happy=0){at(x,y,k,r,()=>{glow(0,0,33);p('M-4-12Q0-22 4-12L7-7L14-6Q21-5 15 1L10 6L11 13Q12 19 6 16L0 13L-7 16Q-13 18-11 11L-10 6L-15 1Q-21-5-14-6L-7-7Z',grad(-16,16,'#fff9ac','#ffae2c'),'#b47225');face(0,0,.43,0,happy)})}
function heart(x,y,k=1,r=0){at(x,y,k,r,()=>p('M0 12C-25-3-10-18 0-8C10-18 25-3 0 12','#f48069','#a04535'))}
function book(x,y,k=1,r=0,flip=0,c=teal){at(x,y,k,r,()=>{
 p('M-42-19Q-20-22 0-11Q20-22 42-19V17Q16 13 0 23Q-16 13-42 17Z',c);
 p('M-38-20Q-17-24 0-14Q17-24 38-20V13Q21 9 0 19Q-21 9-38 13Z','#edc78b','#aa743c');
 p('M-37-24Q-16-26 0-16Q16-26 37-24V9Q21 6 0 16Q-21 6-37 9Z',grad(-25,12,'#fffcdd','#ffe5af'),'#bd8e55',1.35);
 line(0,-15,0,16,'#c89e6b',1.4);
 each(4,i=>{line(-29,-16+i*6,-9,-12+i*6,'#d7b680',1.9);line(9,-12+i*6,29,-16+i*6,'#d7b680',1.9)});
 if(flip>0&&flip<1){const X=cos(flip*Math.PI)*37,Y=sin(flip*Math.PI)*26;p('M0-16Q'+X*.5+' -27 '+X+' '+(-24-Y)+'v33Q'+X*.55+' 5 0 16Z','#fff7d0','#c1955d',1.1)}
})}
function vol(x,y,k=1,c=coral,r=0){at(x,y,k,r,()=>{
 rect(-27,-8,54,16,4,c);rect(-18,-5,43,10,2,paper,'#985f36',1.25);line(-13,0,24,0,'#dab880',1.3);line(-22,-5,-22,5,gold,1.6)
})}
function stack(x,y,k=1){at(x,y,k,0,()=>{vol(0,0,1,coral);vol(-3,-16,1,'#daa043');vol(1,-32,1,teal,-4)})}
function mail(x,y,k=1,r=0){at(x,y,k,r,()=>{rect(-21,-14,42,28,3,'#fff1c9');p('M-20-12L0 3L20-12M-20 12L-6 0M20 12L6 0',null,'#ae784a');heart(0,2,.42)})}
function leaf(x,y,k,r,c='#719d61'){at(x,y,k,r,()=>{p('M0 0Q-17-16 1-36Q18-19 0 0',c,'#27573f',1.45);line(0,-2,1,-26,'#d8d98d',1.35)})}
function flower(x,y,k,c='#ffd25e',r=0){at(x,y,k,r,()=>{each(7,i=>dot(9*cos(i*tau/7),9*sin(i*tau/7),6,c,'#ac653b',.88));dot(0,0,6,'#ef9942','#9a5d32',1)})}
function plant(x,y,k=1){at(x,y,k,0,()=>{each(5,i=>leaf(0,-20,1.25-abs(2-i)*.13,32*(i-2)+w(5)*3,['#659c7c','#447252','#769753','#81ae64','#458469'][i]));p('M-16-22H16L12 0H-12Z','#ca6b43');rect(-18,-27,36,8,3,'#e79e63');line(-12,-14,12,-14,paper,1.4)})}
function cup(x,y,k=1,r=0){at(x,y,k,r,()=>{e(0,14,25,4,'#ebc488',ink);dot(18,0,8,paper,ink);dot(18,0,4,'#a26e48',ink);p('M-18-10Q-17 15 0 14Q17 15 18-10Z','#fff1cf');e(0,-10,18,4.3,paper,ink);e(0,-9,15,2.5,'#874632');heart(0,2,.39);each(2,i=>at(-7+12*i,-18+2*wave(i),.8,6*wave(i,4),()=>p('M0 0C9-10-10-14 0-23',null,'#fffbe29c',2.4)))})}
function windowLight(x,y,k){
 at(x,y,k,0,()=>{rect(-48,-65,96,138,45,'#664732','#3a3b2c',2.5);rect(-42,-59,84,127,40,grad(-60,68,'#264a62','#568e97'),'#d09c61');glow(-16,-29,29);p('M-19-44A15 15 0 1 0-4-22A16 16 0 0 1-19-44','#fff6c5',null);each(6,i=>spark(11+(i*17)%24,-40+i*10,.32+wave(i)*.12));rect(-43,24,86,45,9,'#306366','#684934');line(-42,3,42,3,ink,3);line(0,-57,0,57,ink,3);rect(-50,53,100,8,3,'#ac794c')})
}
function shelf(x,y,k=1){at(x,y,k,0,()=>{
 rect(-4,-64,125,135,3,'#473829','#593a29',3);
 each(2,j=>{each(9,i=>{const h=36+(13*i+j*17)%20,X=1+12.5*i,Y=j*59-5;rect(X,Y-h,11,h,2,[coral,teal,'#d7a158','#7a6378','#599386'][(i+2*j)%5],'#3c3929',1.2);line(X+2,Y-6,X+9,Y-6,'#eeb86d');line(X+2,Y-h+5,X+9,Y-h+5,'#f3c187')});rect(-8,j*59-5,132,8,2,'#a87749')})
})}
function desk(c='#154340',d='#678c78'){
 sky(c,d);windowLight(51,69,1);shelf(363,62);
 glow(233,85,135,'#fbe6a1');
 rect(-3,144,488,60,0,grad(144,200,'#ac7445','#e4ac68'));
 each(11,i=>line(i*118%446,152+(i*7)%45,i*118%446+27+i*4,152+(i*7)%45,'#85533067',1.4));motes()
}
function cloud(x,y,k,c='#fffbdd'){at(x,y,k,0,()=>{e(0,0,32,8,c);dot(-11,-6,10,c);dot(5,-11,15,c);dot(21,-5,8,c)})}
function track(keys,fn){const [x,y,s=1,r=0]=pose(keys);fn(x,y,s,r)}
function road(keys,fn){for(let i=8;i>0;i--){const [x,y]=pose(keys,t-i*.055);spark(x,y,(9-i)*.052)}track(keys,fn)}
function water(y,c='#267f86'){rect(-2,y,484,208-y,0,c,null);each(22,i=>{let x=i*71%467+10*wave(i),Y=y+5+(i*37)%(193-y);line(x,Y,x+7+i%4*4,Y,'#dffff557',1.8)})}
function fruit(x,y,k,r=0,c='#e3653b'){at(x,y,k,r,()=>{p('M0-9C20-18 16 10 4 13L0 12L-4 13C-16 10-20-18 0-9',c,'#923f2a');leaf(0,-9,.43,52);line(0,-8,0,-16);e(-6,-4,2,3,'#fff3b0')})}
function roundPet(x,y,k,r,c,look=0,happy=0,oh=0,kind=0){
 at(x,y,k,r,()=>{
  if(kind===1){p('M-27-8L-25-35L-7-22M8-21L26-35L27-6',c);p('M-22-20L-22-29L-14-23M15-23L22-29L22-18','#ed9578',null)}
  if(kind===2)for(const d of [-1,1]){e(13*d,-29,8,19,c,ink);e(13*d,-31,4,13,'#eea08b')}
  if(kind===3)for(const d of [-1,1]){dot(21*d,-20,10,c,ink);dot(21*d,-20,5,'#db8f72')}
  e(0,0,30,25,c,ink,1.85);if(kind===1)each(3,i=>line(-7+i*7,-23,-6+i*6,-17,'#b76938',3));
  face(0,1,1,look,happy,oh);
  if(kind===1)for(const d of [-1,1]){line(d*23,5,d*35,3,'#8c582f');line(d*23,9,d*34,12,'#8c582f')}
 })
}
function bun(x,y,k=1,r=0){at(x,y,k,r,()=>{e(0,0,28,19,grad(-17,17,'#ffd888','#db823b'),ink);each(3,i=>line(i*10-12,-8,i*10-8,-14,paper,3));face(0,3,.95)})}
function bakery(){
 sky('#ffd79a','#ffe9af');each(16,i=>rect(i*32,0,16,141,0,'#ffc8856b',null));
 rect(0,138,480,64,0,grad(138,200,'#a9663d','#e5ae6a'));each(6,i=>line(i*86,138,i*92-15,200,'#81463059',1.2));
 each(4,i=>{const x=i*112+46;line(x,0,x,17,'#8f5b32');glow(x,28,30);p('M'+(x-20)+' 26l9-15h22l9 15Z',teal);dot(x,29,6,'#fff2ad','#b98447')});
 stack(47,160,1.14);cup(49,102,.94);ground(237,177,122);
 const hot=on(1,17,3),open=on(14,29,1.6),shiver=on(10,14,.8)*w(.33)*1.7;
 at(222+shiver,103,1,0,()=>{
 rect(-111,-72,222,145,19,grad(-70,70,'#f49162','#be5037'),ink,2.7);
 rect(-103,-64,206,32,12,'#ffb581','#9a4932');
 for(const d of [-1,1]){dot(83*d,-48,11,paper,ink);at(83*d,-48,1,hot*135-35,()=>line(0,-8,0,-3,coral,2.8))}
 rect(-52,-58,104,20,7,'#743b30');each(7,i=>dot(-39+i*13,-48,3.9,t>i*2+1?'#ffdc63':'#a35e3d',null));
 rect(-99,-25,198,88,14,'#88402a','#682e23',2.2);rect(-90,-18,180,73,12,grad(-18,54,'#502a24','#c36331'),'#ffb47b',2);
 glow(0,32,76+34*hot);rect(-81,37,162,8,3,'#f1b353');each(8,i=>{const y=35-((t*16+i*31)%51);fade(hot*.8,()=>dot(i*19-70+5*wave(i),y,1.9,'#ffed9d'))});
 });
 const dx=394+3*w(6),chefY=91+2*w(2)-4*open;
 ground(395,171,46);
 e(395,139,34,34,paper,ink);rect(371,122,48,45,10,teal);heart(396,147,.8);
 for(const d of [-1,1]){
  const lift=d<0?on(12,22,2):on(19,26);
  const X=395+d*(29+11*lift),y=139-22*lift;
  e(X,y,11,13,paper,ink);if(d<0)at(X,y,1,9*wave(2),()=>{rect(-13,-15,24,25,7,'#df7249');line(-9,4,7,4,paper);dot(-9,-3,6,'#df7249',ink)})
 }
 for(const d of [-1,1])at(dx+d*21,chefY-30,1,d*(16+5*w(3)),()=>{e(0,-6,10,27,paper,ink);e(0,-8,5,17,'#ffb289')});
 roundPet(dx,chefY,1.29,5*w(6),'#fff2cf',-1,on(20,28),on(11,16));
 at(dx,chefY-38,1,3*w(5),()=>{rect(-20,0,40,13,3,paper);p('M-18 2C-40-2-28-28-14-19Q0-40 14-19C32-28 40-3 19 2Z','#fffcdf')});
 at(396,170,.86,0,()=>{vol(0,0,1.45,coral);vol(-6,-15,1.12,gold)})
 const x=222+shiver,Y=128+open*16,k=.72+.33*a(1,10)+.4*open;
 if(open)at(222,157,1,0,()=>{e(0,7,99,19,'#ffdcb2','#753b24',2);e(0,5,88,14,'#ebb379',null)},open);
 at(x,Y,k,0,()=>{
 if(v===0){
  const split=a(15,19);
  at(0,0,1,0,()=>{
   p('M-40 3Q-37-22-14-19L0-15C13-25 39-18 40 5Q43 19 25 19H-27Q-41 18-40 3Z',grad(-20,16,'#ffe398','#d27730'),ink);
   each(4,i=>line(-23+i*17,-14,-27+i*17,-9,'#fff2c5',3.25));
   e(-27,-1,5,2,'#fff5d7ab');e(24,-2,4,2,'#fff5d7ab');
  },.81+.38*hot);
  fade(1-split,()=>face(0,2,1.28,w(5)*.7,on(7,12),on(12,16)));
  book(0,-3,split,0,on(18,20)*.99,coral);rect(-3,-13,6,1+36*a(18,22),2,'#c93626','#a63521',.7);
  at(0,-15,a(21,22),3*w(2),()=>{
   p('M-12-3C-15-18 15-18 12-3Q2 24-8 6Z','#e14332','#9a3b29');each(5,i=>dot(-6+i*3,-4+i%2*6,1,paper));each(3,i=>leaf(0,-10,.28,(i-1)*61))
  });fade(on(20,28),()=>{p('M-30-22Q-38-31-29-38M32-22Q24-31 32-38',null,'#fff7e7',2)});
 }else if(v===1){
  // A runaway dough ball springs out of the tin.
  bun(-30,1,.64);bun(30,1,.64);bun(0,-2-abs(w(2))*on(3,13)*9,.75+.25*hot);
  if(t>14){vol(0,10,1.36,teal);track([[14,0,-4,.7,0],[16,-34,-54,.89,-70],[18,28,-64,.89,80],[20,10,-11,.9,4],[21,-4,-27,.85,-7],[22,0,-11,.87,0]],bun)}
 }else if(v===2){
  book(0,4,1,0,cl((t-5)/2));each(4,i=>{const D=on(i*2+3,28);at((i-1.5)*19,-11-16*D+wave(i)*2,D,7*wave(i),()=>{rect(-6,-4,12,29,5,'#df7f33');each(3,j=>line(-3,j*6,-1,j*6-3,paper));face(0,11,.27)})});
  line(-32,-6,32,-5,coral,4);heart(0,-5,a(16,18));
 }else if(v===3){
  each(5,i=>{const h=a(i*2,i*2+3),d=i>0?sin(i+t*2)*on(11,18)*i*1.3:0;
   at(d,8-i*h*8,1,d,()=>{rect(-29,-7,58,10,5,i%2?'#f1ad49':'#ffd980');line(-25,-4,24,-4,'#fff1ac')})});
  const jam=a(16,20);rect(-23,-32,46*jam+.01,7,4,'#bb3c36',null);each(4,i=>rect(-23+i*13,-30,6,jam*(11+6*wave(i))+.1,3,'#bb3c36',null));face(0,-11,.9,0,a(21,22));fruit(0,-44,a(20,21));
 }else{
  each(5,i=>{const z=a(i*2+2,i*2+3);const u=i*1.257-.33;at(mix((i-2)*20,26*cos(u),open),mix(0,21*sin(u),open),.32+.32*z,33*sin(t+i),()=>{star(0,0,1);dot(0,1,2,'#844935')})});
  heart(0,0,1.2*open);
 }
 });
 if(!open) p('M145 93L179 93L148 121ZM181 93L198 93L170 120Z','#fff0b12c',null);
 party(222,128,91,19,29);motes();
}
function kitten(){
 desk('#6d454a','#bf7867');stack(403,160,1.16);plant(75,162,.9);ground(231,175,108);
 const paw=on(4,8)+on(11,16)+on(18,23),peek=on(9,14,2);
 const hx=232+13*w(7)+peek*26,hy=87+3*w(3)+peek*22;
 p('M279 150Q350 170 331 99',null,'#5f3821',20);p('M279 150Q350 170 331 99',null,'#e69742',16);
 at(330,102,1,20*w(3),()=>{rect(-8,-22,16,27,8,'#f8b858');rect(-8,-12,16,6,2,'#a96331',null)});
 e(236,137,63,48,'#e89948',ink);
 roundPet(hx,hy,2,6*w(5)+8*peek,'#ffbc64',w(5),on(23,28),on(8,12),1);
 book(233,147,1.79,0,cl((t-20)/2));
 if(v===0){
  const [x,y]=pose([[0,247,144],[4,306,115],[7,331,81],[10,295,55],[13,194,92],[16,137,114],[19,167,101],[22,232,139],[26,234,154]]);
  p('M231 155Q'+(x+24*w(3))+' '+(y+55)+' '+x+' '+y,null,'#b63d30',6);star(x,y,.82,w(2)*13);
 }else if(v===1){
  const [x,y,r]=pose([[0,81,140,0],[7,160,127,180],[10,206,152,350],[14,308,149,525],[17,343,160,670],[23,173,165,-45],[29,115,158,-100]]);
  p('M82 161Q149 198 195 155T'+x+' '+y,null,'#b6423a',3);at(x,y,1,r,()=>{dot(0,0,19,'#dc6251',ink);each(4,i=>e(0,0,17-i*2,5+i*3,null,'#ffae79',1.5))});
  heart(243,155,on(21,29)*1.2);
 }else if(v===2){
  each(6,i=>{const u=a(i*1.8+2,i*1.8+6);at(mix(400,181+i*19,u),150-abs(sin(u*Math.PI))*112,1,360*u,()=>{dot(0,0,9,'#e2a15d',ink);each(4,j=>dot(8*cos(-2.8+j*.74),8*sin(-2.8+j*.74),3.2,'#925538'));})});
  fade(a(15,17),()=>{p('M184 154Q235 180 282 154',null,coral,2.5);star(233,149,1,7*w(3))});
 }else if(v===3){
  const [x,y]=pose([[0,406,106],[6,270,94],[9,141,80],[14,217,32],[18,295,61],[22,236,97],[25,241,145]]);
  at(x,y,1,w(3)*17,()=>{for(let d of [-1,1]){e(d*(9+5*w(.6)),0,10,13,'#9dd7c6',ink);dot(d*10,1,4,gold)}e(0,1,3,10,'#58432a')});
 }else{
  const nap=on(7,21,2);
  at(hx,hy+4,1.1,-4,()=>{rect(-40,-17,80,29,13,'#467d8d','#39474b');each(2,i=>spark(i*37-19,-4,.76))},1.1*nap);
  each(3,i=>{const u=(t*.32+i*.33)%1;fade(nap*sin(u*Math.PI),()=>{e(280+u*60,74-u*61,u*12,u*12,'#fffdf65c',paper);spark(280+u*60,74-u*61,u)})});mail(239,150,a(18,23)*1.25)
 }
 for(const d of [-1,1]){const lift=d>0?paw:on(9,12)+on(16,19);const X=233+d*62+d*11*lift,Y=146-38*lift;e(X,Y,17,14,'#fff0c7',ink);line(X,Y+5,X,Y+11,'#c28957');line(X-6,Y+4,X-6,Y+10,'#c28957')}
 party(235,123,105,22,28);
}
function constellations(){
 sky('#142441','#49738b');
 each(65,i=>{const x=(i*79+17)%475,y=(i*43+9)%144;fade(.55+.4*wave(i,3+i%5),()=>dot(x,y,i%3*.45+.4,paper))});
 glow(67,44,49);p('M66 20A23 23 0 1 0 86 54A24 24 0 0 1 66 20','#ffefb3',null);
 each(4,i=>cloud(45+i*123+11*wave(i,17),110+8*wave(i),1.5,'#91bfce45'));
 p('M0 129Q68 98 156 147Q293 169 413 117L480 141V204H0Z','#224e5a',null);
 each(17,i=>at(14+i*29,182, .65+.26*sin(i*3.9),0,()=>p('M0-70L-17-21L-10-23L-24 2H24L10-23L17-21Z','#153d48',null)));
 water(174,'#152f40');
 const forms=[
 [[-82,-27],[-36,-24],[0,-6],[36,-24],[82,-27],[82,25],[38,28],[0,43],[-38,28],[-82,25],[-82,-27],null,[0,-6],[0,43]],
 [[-80,23],[-42,-3],[-25,-42],[-1,-9],[72,-23],[43,-2],[71,13],[12,14],[-35,40],[-19,15],[-80,23]],
 [[-50,36],[-50,-5],[-69,-5],[0,-51],[69,-5],[51,-5],[51,36],[-50,36],null,[-10,36],[-10,4],[10,4],[10,36]],
 [[-74,0],[-52,-32],[-18,-28],[0,-10],[19,-28],[52,-32],[74,0],[52,21],[0,50],[-52,21],[-74,0]],
 [[-60,30],[-80,0],[80,0],[59,30],[-60,30],null,[-14,-1],[-14,-48],[56,-2],null,[-54,-1],[-25,-32],[-25,0]]
 ];
 const pts=forms[v],cx=241+(v===1||v===4?on(19,29,4)*60:0),cy=75+3*w(5),shine=on(17,29,1.3);
 glow(cx,cy,shine*73+1,'#588ace');
 pts.forEach((P,i)=>{
  if(!P)return;
  const u=a(1+i*1.09,4+i*1.09),X=cx+P[0],Y=cy+P[1];
  const x=mix(242,X,u)+sin(u*Math.PI)*wave(i)*42,y=mix(153,Y,u)-sin(u*Math.PI)*49;
  if(u>.77&&pts[i-1]){const [jx,jy]=pts[i-1];fade((u-.77)*4.35,()=>line(cx+jx,cy+jy,x,y,'#ffeab0',1.75))}
  if(u>0){glow(x,y,10+3*wave(i));spark(x,y,.69+.2*wave(i))}
 });
 if(v===0)for(let d of [-1,1])each(3,i=>line(cx+d*13,cy+4+i*9,cx+d*66,cy-10+i*9,'#ffeaab',1.5*shine+.001));
 if(v===1)each(6,i=>spark(cx-105-i*11,cy+27+wave(i,2)*9,.8*shine));
 if(v===2){fade(shine,()=>{rect(cx-37,cy,13,15,1,gold,null);rect(cx+24,cy,13,15,1,gold,null)})}
 if(v===3)heart(cx,cy+6,shine*(1.24+.16*w(.98)));
 if(v===4)each(6,i=>fade(shine,()=>line(cx-88+30*i,cy+39+3*wave(i),cx-67+30*i,cy+39+3*wave(i),paper,1.25)));
 const angle=t*.8;star(241+on(1,29,3)*(118*cos(angle)),148-on(1,29,3)*(74+46*sin(angle)),.69,13*w(3));
 book(241,167,1.35,0,(t/4)%1);party(cx,cy,101,20,28)
}
function whale(){
 sky('#78c6db','#ffebbb');glow(397,44,71);dot(397,44,24,'#ffdd81');
 each(4,i=>cloud(i*146-5+28*wave(i,17),29+17*wave(i,11),1.16+i*.13,'#fffde6d9'));
 p('M0 137Q84 80 140 137T363 129T480 121V166H0Z','#458f93',null);water(132,'#277a8a');
 const dive=on(4,10,2.35),J=on(12,23,2.6),x=225+45*w(15),y=120+3*w(4)+51*dive-9*J;
 at(x,y,1,6*w(5),()=>{
  at(86,-10,1,17*w(2.2),()=>p('M-14 1Q-7-39-32-45Q-1-53 7-31Q11-53 41-47Q19-34 17-9L10 11Z','#4d90b5','#1c5167',2.4));
  p('M-102 3Q-106-45-55-45Q-5-50 28-17Q64 12 88-12L103-8C83 58-93 70-102 3Z',grad(-42,40,'#76bfcb','#3686ac'),'#17485c',2.4);
  p('M-99 13Q-31 36 90 9Q-5 82-99 13Z','#fff1c7','#2c6676');each(6,i=>line(-55+i*17,25,-51+i*16,34,'#d7ac76',1.3));
  face(-59,-7,1.64,-.65,on(22,29),on(9,12));
  at(12,6,1,w(2)*13,()=>p('M0 0Q6 33 35 18L19-3','#599dbe','#215973'));
 });
 each(8,i=>{const f=(t*.44+i*.125)%1;fade(J*(1-f),()=>dot(x+(i-4)*f*35,y-35-sin(f*2.6)*55,2+i%4,'#d0fff6','#359eaf',1))});
 const X=x+9,Y=y-46-J*22;
 each(7,i=>{const T=(t*.5+i*.23)%1;fade(dive*(1-T),()=>dot(X-48+15*i+9*wave(i),161-T*64,2+i%5,'#d7ffff60','#d7ffffbb',1.1))});
 if(v===0){book(X,Y,1.02,0,(t/1.6)%1);fade(on(18,28),()=>at(X+34,Y-20,1,0,()=>{dot(0,0,12,'#eafff9b0','#fff');p('M-2-4Q5-6 2 3L-2 7',null,teal,3)}))}
 if(v===1){each(7,i=>{const u=a(10+i,14+i);at(mix(X,85+i*52,u),mix(Y,45+10*wave(i),u),u,8*wave(i),()=>{dot(0,0,19,'#fffdeb63',paper);vol(0,1,.52,[teal,coral,gold][i%3])})});star(X,Y,.8)}
 if(v===2){at(X,Y+5,.87,w(3)*7,()=>{p('M-44-6H44L24 14H-29Z',coral);p('M-8-8V-42L29-9Z',paper);line(-8,-40,-8,-2);mail(1,3,.42)});heart(X+47,Y-10,on(16,27)*.74)}
 if(v===3){each(5,i=>fade(on(11+i,28),()=>{g.beginPath();g.arc(X,y-31,37+i*5,Math.PI,2*Math.PI);g.lineWidth=5;g.strokeStyle=['#9c83ba','#769cdb','#84d0a3','#ffda5a','#fb8469'][i];g.stroke()}));cloud(X-55,y-29,.74);cloud(X+55,y-29,.74);star(X,Y,.72)}
 if(v===4){stack(X,Y+10,.8);const u=on(10,29,3);each(4,i=>{let xx=mix(X,56+i*121,u),yy=mix(Y,142+5*wave(i),u)-sin(u*3.14159)*62;at(xx,yy,u*.49,8*wave(i),()=>{vol(0,6,1.1,coral);roundPet(0,-15,.76,0,paper,0,on(20,26),0,1)})})}
 water(150,'#2797a4');each(12,i=>e(i*42+6*wave(i,2),152+3*wave(i),30,8,'#60c2bd'));party(X,Y,62,19,26);
}
function octo(){
 sky('#103850','#39a399');each(23,i=>{const x=i*109%475+wave(i)*5,y=195-((t*8+i*59)%210);dot(x,y,1+i%6,'#88ffee22','#9fffea6a',1)});
 p('M0 182Q99 148 214 178T480 164V204H0Z','#e6b773',null);
 for(let d of [-1,1])each(6,i=>leaf(240+d*(225-8*i),180,1.25+i*.23,25*wave(i,7),['#20716d','#77bd76','#469680'][i%3]));
 const x=239+6*w(7),y=85+4*w(3);
 const colors=['#e78973','#ee8c73','#ffab87','#f28b73'];
 const targets=[];
 for(let i=0;i<8;i++){
  const d=i<4?-1:1,j=i%4,theta=i*tau/8+t*.62;
  const mixup=on(5,18,3.5);
  let X=x+d*(125-16*j)+14*wave(i,4),Y=52+j*36+6*wave(i,3);
  if(v===1||v===4){X=mix(X,x+146*cos(theta),mixup);Y=mix(Y,96+54*sin(theta),mixup)}
  if(v===2){Y-=on(5+i*1.5,8+i*1.5)*25;X+=d*on(11,16)*22}
  if(v===3)Y+=wave(i,1.6)*mixup*18;
  Y=Math.max(36,Math.min(Y,164));
  const path='M'+(x+d*15)+' '+(y+23)+' C'+(x+d*(65+j*7))+' '+(y+50+j*10)+' '+(X+d*12)+' '+(Y+28+6*wave(i))+' '+X+' '+Y;
  p(path,null,'#743f45',20);p(path,null,colors[j],16);dot(X,Y,9,colors[j]);targets.push([X,Y])
 }
 at(x,y,1,3*w(4),()=>{
  e(0,-3,56,52,grad(-48,44,'#ffb78e','#e97565'),'#863c3a',2.5);
  each(3,i=>dot(-40+i*10,-25-i*6,2+i*.45,'#ffe6b78a'));e(-19,-37,13,5,'#ffd3a2');for(let d of [-1,1])dot(21*d,0,17,'#ffefd4',ink,2.5);
  line(-4,0,4,0,ink,2);face(0,0,1.74,w(7),on(23,29),on(10,12))
 });
 targets.forEach(([X,Y],i)=>{
  if(v===0&&i===7){cup(X,Y-16,.89);at(X,Y-25,.8,-28+25*w(1),()=>{line(0,0,5,-31,ink,4);line(0,0,5,-31,paper,2)})}
  else if(v===1){if(i===6)star(X,Y-10,.8);else mail(X,Y-8,.81,13*wave(i))}
  else if(v===2){at(X,Y-10,1,26*wave(i,2),()=>{rect(-4,-18,8,31,2,i%2?coral:gold);p('M-4-18L0-27L4-18Z',paper)})}
  else if(v===3){dot(X,Y-7,12,'#ffffe79c',paper);at(X,Y-7,.9,12*wave(i),()=>{dot(-3,3,4,ink);line(1,3,1,-8);line(1,-8,7,-5,ink,3)})}
  else if(v===4)flower(X,Y-9,1,[gold,paper,'#ff876e'][i%3],t*30+i*33);
  else if(i%3===0)book(X,Y-9,.61,8*wave(i),(t/3+i*.34)%1);else vol(X,Y-9,.77,[teal,coral,gold][i%3],9*wave(i))
 });
 book(x,161,1.37,0,(t/3)%1);const k=on(19,29,2);
 if(v===0)heart(327,119,k);if(v===1)mail(x,152,k);if(v===2)star(x,155,k);if(v===3)each(5,i=>spark(x+(i-2)*18,150+7*wave(i),k));if(v===4)heart(x,146,k*1.48);
 party(x,95,82,20,28)
}
function greenhouse(){
 sky('#9dd2bd','#fff0b7');glow(95,35,88);
 each(9,i=>{const X=65*i;line(X,-1,X,125,'#538978',4);line(X+4,-1,X+4,125,'#dceabd',2)});
 line(0,43,480,43,'#5f8a6e',5);
 each(16,i=>leaf(i*36,140,1.4+.6*wave(i,12),20*wave(i,8),i%2?'#74a766':'#568e61'));
 rect(-2,127,485,76,1,grad(127,203,'#ac7247','#e9bd77'));
 each(4,i=>line(0,135+i*18,480,135+i*18,'#90563256'));
 stack(60,164);plant(60,120,.85);motes();
 // Tiny watering can and rabbit
 const tip=on(1,7,1.3);
 roundPet(394,104+4*w(4),1.32,-13*tip,paper,-1,on(21,27),on(9,14),2);
 e(393,141,32,14,paper,ink);
 at(333-4*tip,138-74*tip,1,-32*tip,()=>{
  dot(20,2,18,null,teal,7);p('M-17 10L-51-21L-46-28L-7-5Z','#548c83');rect(-24,-19,50,39,8,teal);rect(-29,-22,59,7,3,'#90b7a2');heart(1,0,.81)
 });
 each(6,i=>{const u=(t*.94+i/6)%1;fade(tip,()=>e(274-u*46+4*wave(i),71-14*sin(u*Math.PI)+46*u*u,2,4,'#8de2e9','#338c90',1))});
 ground(226,176,60);at(225,142,1,3*w(1.3)*on(5,10),()=>{
 p('M-44-17H44L32 27Q0 39-32 27Z',grad(-10,32,'#efa45b','#c36946'));rect(-48,-26,96,13,4,'#e89453');face(0,5,1.13,0,on(18,27),on(6,10))});
 const grow=a(4,14),x=226+5*w(6),y=120-grow*78;
 p('M225 117Q205 '+((117+y)/2)+' '+x+' '+y,null,'#35603b',5);
 each(4,i=>{const d=i%2?1:-1,k=a(5+i*1.6,9+i*1.6),X=222+d*11,Y=112-i*14;
 const stem='M219 '+Y+'l'+(d*25*k)+' '+(-17*k);
 p(stem,null,'#31673f',3);leaf(X,Y,k*1.17,d*55+w(3)*4);
 if(v===0)book(X+d*31,Y-22,k*.45,d*13,(t/4+i/4)%1);
 if(v===1)fruit(X+d*32,Y-16,k,5*wave(i));
 if(v===2)mail(X+d*25,Y-18,k*.68,10*wave(i));
 if(v===3)flower(X+d*31,Y-17,k,[gold,paper,'#fa9081','#ffbe49'][i],t*14);
 if(v===4)star(X+d*34,Y-21,k*.77,7*wave(i));
 });
 if(v===0){book(x,y,.72*grow,4*w(3),(t/4)%1);track([[11,298,125,0],[15,298,78,1],[18,180,39,1],[21,223,17,1],[23,241,36,1]],(X,Y,K)=>at(X,Y,K,0,()=>{dot(-7,0,5,ink);dot(1,0,8,coral,ink);dot(-1,-3,1.7,ink);dot(5,1,1.6,ink)}))}
 if(v===1){fruit(x,y,1.3*grow);track([[14,246,71,0],[16,267,70,1],[18,308,153,1],[19,325,110,1],[21,363,118,1]],fruit)}
 if(v===2){road([[10,x,y,0,0],[14,x,y,1,5],[17,172,61,1,-23],[21,310,29,1,17],[24,391,132,1,0]],mail)}
 if(v===3){flower(x,y,1.54*grow,gold,w(5)*10);face(x,y,.5,0,on(21,27));const u=t*.82;at(x+78*cos(u),70+38*sin(u),on(8,29),17*wave(1),()=>{e(0,-9,12,6,paper,ink);e(0,0,14,9,gold,ink);line(0,-7,0,7,ink,4);dot(8,-1,2,ink)})}
 if(v===4){fade(on(13,30,4),()=>rect(0,0,480,200,0,'#1223509a',null));star(x,y,1.23*grow,13*w(3),on(21,27));each(4,i=>star(238+(i-1.5)*82,43+wave(i)*18,on(16+i,30)*.62))}
 party(227,78,77,16,27)
}
function press(){
 desk('#493e41','#a86c50');stack(424,156,1.25);cup(424,90,.97);
 const k=on(7,10,.43)+on(14,17,.43)+on(21,24,.43),u=a(3,8);
 // Letterpress, platen and lever
 rect(210,35,145,117,13,'#824a35');rect(223,47,119,94,8,'#372f2d');
 rect(202,136,161,29,7,teal);each(3,i=>dot(230+i*53,150,4,gold,ink));
 at(336,44,1,k*50,()=>{line(0,0,28,-26,ink,9);line(0,0,28,-26,'#cf8b48',5);dot(29,-27,9,coral,ink)});
 rect(262,38,34,29+56*k,4,'#bf9b64');rect(233,56+56*k,95,16,4,'#dd9e52');rect(239,72+56*k,83,7,1,ink);
 rect(202,23,163,24,5,teal);each(6,i=>spark(223+i*23,34,.58));
 at(133,112+2*w(4),1,4*w(4),()=>{
 each(12,i=>at(0,0,1,15*i-84,()=>p('M-19-27L0-70L19-27Z',i%2?'#a76440':'#875035','#603822',1.3)));
 e(0,-3,55,48,'#a7653e',ink);e(3,6,43,37,'#ffe0ab',ink);face(6,7,1.48,1,on(23,28),on(11,13));e(7,17,5,3,ink);
 });
 const [X,Y,K,R]=pose([[0,190,123,.62,-16],[6,285,126,.73,0],[8,285,126,.73,0],[11,244,127,1,0],[13,285,126,.73,0],[15,285,126,.73,0],[18,249,137,1,0],[20,285,126,.73,0],[22,285,126,.73,0],[25,253,105,1.54,-6],[28,253,105,1.54,-6]]);
 const stage=t<8?0:t<15?1:t<22?2:3;
 at(X,Y,K,R,()=>{
 rect(-36,-25,72,50,3,paper,'#af6b38');rect(-31,-21,62,42,2,null,'#dfb379',1);
 if(!stage)return;
 if(v===0)at(0,0,1,180*(1-a(16,19)),()=>{p('M-9-6C-11-21 15-18 7-5L0 2V5',null,teal,5);dot(0,13,3,teal)});
 if(v===1)each(stage,i=>at((i-1)*18,3*w(3,i),.61,i*20-20,()=>{e(0,2,10,8,coral);each(3,j=>dot(j*9-9,-9,3.5,coral))}));
 if(v===2){for(let d of [-1,1])at(9*d,0,.62,16*d*on(23,29)*w(.8),()=>{e(0,-6,12,13,d<0?teal:stage>1?coral:paper,ink);e(0,10,8,9,gold,ink)});if(stage>2)face(0,0,.38)}
 if(v===3){if(stage>0)book(0,5,.59);if(stage>1)star(0,-6,.67,4*w(3));if(stage>2)each(2,i=>spark(39*i-20,-12,.6,'#e7982b'))}
 if(v===4){rect(-16,-15,32,30,3,'#9ac0af');if(stage>1)flower(0,0,.93,coral);if(stage>2)heart(0,0,.53)}
 });
 if(k>.01){
  rect(233,56+56*k,95,16,4,'#dd9e52');rect(239,72+56*k,83,7,1,ink);
  each(5,i=>rect(245+i*15,60+56*k,5,6,1,'#ffdf8b',null))
 }
 each(2,i=>e(104+66*i+18*u,151-15*k,10,9,'#ffe0ac',ink));
 if(k>.89)each(3,i=>spark(215+i*63,111+(i%2)*12,.8));
 party(251,111,87,24,30);
}
function railway(){
 sky(v===1?'#1c3452':'#80b8be',v===1?'#597599':'#ffdea3');dot(395,40,22,'#fff0af');glow(395,40,55);
 const dist=pose([[0,0],[5,240],[10,430],[16,430],[21,520],[30,1110]])[0];
 each(8,i=>cloud((i*136+810-dist*.22)%880-60,22+i%3*17,1+wave(i)*.15,'#fffcdb99'));
 each(8,i=>e((i*137+1400-dist*.42)%1050-123,142,113,59+27*wave(i,27),i%2?'#5a8771':'#518087'));
 each(20,i=>{const x=(i*89+1700-dist)%1450-40;at(x,147,.8+.2*sin(i),0,()=>{line(0,0,0,-49,ink,5);p('M0-75L-21-30H-13L-28-10H28L12-30H21Z',v===4?'#e19143':'#286456',null)})});
 const stop=753-dist;
 at(stop,47,1,0,()=>{rect(-5,0,10,104,2,'#ac7344');rect(-49,-22,98,41,9,paper);book(0,-1,.64);each(2,i=>dot(i*76-38,0,2.5,'#805130'))});
 rect(0,147,480,57,0,'#bd8957',null);
 each(20,i=>rect((i*31+1300-dist*1.3+620)%620-17,159,17,32,2,'#835336'));
 for(let y of [159,181])rect(-1,y,482,5,1,'#ddbf8b');
 const X=pose([[0,109],[6,184],[11,215],[16,215],[24,234],[30,307]])[0],Y=129+w(.35)*1.15*(1-on(10,17));
 at(X,Y,1,0,()=>{
  rect(-158,6,318,14,5,teal);rect(-149,-55,75,65,6,'#26746b');rect(-159,-64,96,12,5,'#e6814b');
  rect(-137,-44,43,41,3,'#412f29');roundPet(-115,-21,.66,w(3)*6,'#f1a752',1,on(11,17),0,3);
  rect(-174,-26,33,36,5,'#ce5431');rect(-168,-55,16,29,2,ink);rect(-174,-61,27,9,2,coral);
  for(let i=0;i<8;i++)at(-146+i*41,24,1,-dist*2,()=>{dot(0,0,13,ink);dot(0,0,10,'#d09650');line(-7,0,7,0,paper);line(0,-7,0,7,paper);dot(0,0,3,ink)});
  each(3,j=>{const x=-35+j*79;rect(x-33,-15,72,26,4,[gold,coral,teal][j]);vol(x,-22,.89,[coral,teal,'#b76c47'][j])});
 });
 each(5,i=>{const u=(t*.63+i/5)%1;fade(1-u,()=>cloud(X-160+u*74,Y-65-u*49,.4*u+.23,'#fffde2'))});
 const k=on(9,20,2);
 if(v===0){each(3,i=>book(X-34+79*i,Y-43,.69,4*wave(i),(t/3+i/3)%1));at(X+51,44,k,4*w(3),()=>{rect(-39,-17,78,34,4,paper);each(3,i=>dot(i*24-25,0,5,t>11+i*1.7?teal:'#d7b682'));line(32,-13,32,13,coral)})}
 if(v===1)each(3,i=>{const j=a(5+i*3,11+i*3);star(mix(70+i*112,X-34+i*79,j),mix(24,Y-43,j)-15*sin(j*3.14),1,12*wave(i))});
 if(v===2){each(3,i=>{const u=on(9+i,29,2);roundPet(X-34+79*i,Y-48-abs(w(2,i))*u*18,.79,9*wave(i),[paper,'#f8b051','#d3986b'][i],1,k,0,i+1)})}
 if(v===3)each(3,i=>{const u=a(8+i*2,11+i*2);mail(mix(X-34+79*i,stop,u),mix(Y-44,46,u)-sin(Math.PI*u)*28,1,10*wave(i))});
 if(v===4){each(3,i=>{const u=a(2+i*3,10+i*3);leaf(X-34+79*i,Y-25,u*.95,15*wave(i));flower(X-34+79*i,Y-28-u*40,.7+.48*u,[gold,coral,paper][i],t*22)})}
 party(298,68,82,13,18);motes();
}
function plane(x,y,k=1,r=0){at(x,y,k,r,()=>{
 p('M-31-19L38-5L-24 20L-12 1Z','#fff9de');p('M-12 1L38-5L-4 7L-12 20Z','#b2cec1');p('M-12 20L-4 7L8 8Z','#568579');line(-22,-13,8,-7,'#ed9b63',2)
})}
function origami(){
 sky('#729faa','#fcdca7');glow(366,37,72);dot(366,37,22,'#fff3c5');
 each(6,i=>cloud((i*119+917-10*t)%700-80,24+22*(i%4),1.1+.15*wave(i),i%2?'#fff8d9':'#ffe7c2'));
 each(8,i=>e(i*81,171,74,61+26*sin(i*6.7),'#477b72'));
 if(v===1)water(124,'#3e99a6');else{each(10,i=>at(i*54,166,.67+.38*sin(i*4),0,()=>{rect(-22,-30,48,50,1,paper);p('M-31-30L0-56L30-30Z',i%2?teal:coral);rect(-6,-20,12,26,2,'#ac6941');rect(10,-22,9,10,1,gold)}))}
 rect(-2,162,484,40,1,'#b87c49');rect(0,167,480,7,1,'#efc078',null);stack(56,146,.9);plant(445,158,.87);book(228,165,v===1?1.29-.83*on(12,26,2):1.29,0,(t/3)%1);
 const start=[[0,224,142,.5,-12],[3,196,99,.86,-33],[5,97,62,.94,-166],[7,72,99,.97,-279],[9,145,84,1,-378]];
 const routes=[
 [[12,235,30,1,-361],[15,382,59,1,-322],[18,346,123,.91,-220],[21,223,128,.88,-158],[24,235,153,.44,0]],
 [[13,349,104,1,6],[15,319,134,1,0],[18,288,133,.98,0],[23,126,135,.84,-7],[25,95,135,.76,2]],
 [[12,269,97,.96,-359],[15,374,61,1.14,-382],[19,304,76,.87,-182],[24,98,106,.73,-175]],
 [[12,207,56,.9,-338],[15,259,98,.9,-312],[18,340,41,1,-368],[22,390,86,.67,-271],[25,374,111,.54,-183]],
 [[13,351,64,.87,-360],[16,251,48,1,-525],[20,92,70,1,-534],[23,187,103,1,-354],[26,220,141,.74,-286]]
 ];
 const keys=start.concat(routes[v]),[x,y,k,r]=pose(keys);
 for(let i=1;i<18;i++){const [X,Y]=pose(keys,t-.12*i);dot(X,Y,1.6-i*.065,'#fff8de')}
 const fold=a(0,3);
 if(v===0){fade(a(20,24),()=>line(194,164,219,168,'#bd5032',3));fade(1-a(21,24),()=>plane(x,y,k*fold,r));spark(213,163,on(23,29)*1.4)}
 if(v===1){fade(1-a(12,14),()=>plane(x,y,k*fold,r));at(x,y,k*a(12,14),w(3)*7,()=>{p('M-36-3L-20 14H19L36-3Z',paper);p('M-20-3L0-28L20-3Z','#ffb271');face(0,4,.51)});each(5,i=>spark(x+37+i*12,144+wave(i)*4,on(16,28)*.57))}
 if(v===2){plane(x,y,k*fold,r);each(3,i=>{const [X,Y,K,R]=pose(keys,t-.72*(i+1));at(X,Y+10*(i+1),.52*on(7+i,27),R,()=>{plane(0,0,1);heart(-11,-6,.39)})})}
 if(v===3){roundPet(382,134,.97,-6,paper,-1,on(25,29),0,2);plane(x,y,k*fold*(1-a(20,23)),r);mail(x,y,a(20,23),w(4)*10);heart(401,81,on(24,29))}
 if(v===4){plane(x,y,k*fold*(1-a(21,23)),r);at(x,y,a(21,23),w(2)*12,()=>{for(const d of [-1,1])at(0,0,d,0,()=>{p('M0 0L28-24L22 2L34 15L12 16Z',paper);heart(16,-2,.54)},.81+.17*w(.55));line(0,-6,0,12,ink,3)})}
 party(x,y,46,21,28)
}
function bug(x,y,k,r,light,sleep=0){
 at(x,y,k,r,()=>{glow(0,14,28+22*light);for(let d of [-1,1]){at(0,4,1,d*(40+25*w(.31)),()=>e(0,-14,7,14,'#ecf9dbbd','#345451'))}
 e(0,12,9,13,light>.3?gold:'#937c43',ink);line(-7,7,7,7,'#986132',2);
 line(-4,-8,-9,-18,ink);dot(-9,-18,2,gold);line(4,-8,9,-18,ink);dot(9,-18,2,gold);
 e(0,-3,13,12,'#a36040',ink);e(0,-1,11,9,'#ffda99');face(0,-2,.48,0,0,0,sleep>.5);
 })
}
function fireflies(){
 sky('#12353f','#216458');glow(90,51,52,'#a6ddbb');dot(90,51,24,paper);dot(99,43,24,'#194646');
 each(19,i=>at(i*32-25,162, .9+.72*abs(wave(i,33)),0,()=>p('M0-70L-17-21L-10-23L-21 2H22L10-23L17-21Z','#173f3d',null)));
 each(22,i=>leaf(i*26,192,1+i%3*.61,24*wave(i,7),i%2?'#266550':'#2d8061'));
 e(237,183,274,36,'#684932','#443327',3);e(237,170,261,30,'#b0824b',ink);e(237,172,227,25,'#c19259','#d4a66f',3);motes();
 const dim=on(8,20,2.6),help=on(11,23,3),done=on(22,29);
 if(v===0){book(234,139,2.15,0,cl((t-23)/2));const X=168+125*a(3,24);glow(X,133,58);line(169,138,X,138,'#fcb431',2);
 each(3,i=>{const d=i-1;bug(234+d*(106-help*58),61+9*wave(i)+(!d?47*dim:help*25),1.32,9*wave(i)+(!d?21*dim:0),d?1:1-dim,!d?dim:0)})}
 if(v===1){
  rect(191,64,97,100,24,'#a8e3d432','#d6e6c4',2);rect(202,54,74,13,4,'#c8e0cf47',paper);
  each(6,i=>{const u=a(i*2,i*2+6)*(1-a(18+i*.7,22+i*.7)),X=mix(58+i*72,217+i%3*22,u),Y=mix(43+22*wave(i),95+31*(i%2),u);bug(X,Y+7*wave(i),.65,15*wave(i),1)});
  glow(240,113,59*dim+1);heart(240,115,1.4*done)
 }
 if(v===2){
  stack(95,157,1.25);stack(386,157,1.32);p('M95 111Q240 65 386 108',null,'#e2bd62',2);
  each(8,i=>{const x=99+40*i,off=on(6+i,8+i);line(x,99,x,112,ink,1.6);dot(x,115,9,off?gold:'#fff3b2',ink);if(off)glow(x,114,28)});
  bug(99+a(6,15)*280,75+10*w(1),1.1,15*w(3),1);bug(380-a(6,15)*280,43+7*w(1),1.1,-10*w(3),1);book(236,157,1.3,0,(t/4)%1)
 }
 if(v===3){
  const L=pose([[0,0],[6,77],[9,132],[16,209],[24,290]])[0];each(12,i=>vol(91+i*27,151-9*wave(i),.49,i<L/24?gold:teal));
  roundPet(92+L,120-abs(w(1.6))*12,.86,10*w(2),paper,1,done,0,2);
  bug(145+L*.86,58+wave(3)*16,1.15,9*w(3),1);glow(148+L*.85,126,46);mail(399,90,done)
 }
 if(v===4){
  book(238,146,1.91,0,(t/6)%1);
  each(10,i=>{const u=tau*i/10,s=on(5,27,4),x=mix(i*44+39,240+7.1*16*sin(u)**3,s),y=mix(54+wave(i)*25,72-5*(13*cos(u)-5*cos(2*u)-2*cos(3*u)-cos(4*u)),s);
   bug(x,y+3*wave(i),.61,9*wave(i),1)});heart(240,78,1.61*on(13,26,3))
 }
 party(236,99,135,20,28)
}
function winter(){
 sky('#223854','#879cc1');glow(390,37,70);dot(390,37,21,'#ffeaad');
 each(10,i=>{const x=i*57-10;at(x,130,.55+(i%3)*.19,0,()=>{rect(-31,-40,62,50,4,i%2?'#9c5141':'#3d6866');p('M-37-37L0-75L37-37Z',paper);each(3,j=>rect(-24+18*j,-28,10,15,2,gold))})});
 e(211,177,352,61,'#fffcef');e(400,190,224,58,'#d5e6e9');
 for(let d of [-1,1])at(242+d*194,151,1,0,()=>{
  rect(-6,-23,12,32,1,'#995e3c');each(3,j=>at(0,-76+j*31,.72+j*.21,0,()=>{p('M0-48L-34 4H34Z',teal);p('M0-49L-23-15L-7-23L6-16L23-14Z',paper,'#aacccc');dot(-15,0,4,j===1?gold:coral)}));star(0,-112,.73)
 });
 const bounce=abs(w(3)),x=206+6*w(6),y=103-6*bounce;
 ground(240,171,129);
 at(x,y,1,0,()=>{
 e(0,31,54,37,'#a76a4c',ink);roundPet(0,-12,1.6,6*w(5),'#db9b69',.7,on(22,29),on(11,15),3);
 p('M-39-40Q-12-91 39-41Z',coral);rect(-40,-47,80,12,6,paper);dot(0,-63,10,paper,ink);
 rect(-39,15,78,12,6,coral);rect(-30,20,16,30,4,'#db5839');line(-28,41,-16,41,paper,3)
 });
 if(v===0){
  each(3,i=>{const u=a(1+i*5,6+i*5);dot(mix(401,308,u),mix(144,146-i*39,u)-49*sin(u*Math.PI),30-i*4,'#fffdee','#6994a4',1.5)});
  fade(a(16,18),()=>{face(308,66,.81);p('M302 72L281 74L304 77Z',coral);rect(282,87,52,9,5,coral);book(306,130,1.02,0,(t/2.6)%1)})
 }
 if(v===1){stack(306,161,1.37);
  const u=a(7,17);
  each(5,i=>at(307+11*i-22,102-i*11*u,u,w(3,i)*10,()=>{rect(-5,-10,10,34,1,paper);glow(0,-10,20);e(0,-13,4,6+w(2),gold,coral)}));star(306,33,on(18,30),7*w(2))
 }
 if(v===2){
  book(277,152,1.47,0,(t/4)%1);at(312,101+wave(2)*4,1,4*w(3),()=>{dot(0,0,49,'#b8eefb50','#f6faff',2);each(13,i=>dot(33*wave(i,10),((i*31+t*12)%64)-32,1+i%2,paper));roundPet(0,0,.86,4*w(2),paper,-1,on(14,22),0,2);rect(-33,39,66,16,5,'#b06a42')});
  heart(257,81,on(16,29))
 }
 if(v===3){cup(308,138,1.75);each(4,i=>{const u=a(2+i*4,6+i*4);at(mix(234,285+i*13,u),mix(133,119,u)-83*sin(Math.PI*u),.89,360*u,()=>{rect(-8,-10,18,20,5,paper);face(0,-2,.31)})});
  each(3,i=>heart(302+13*wave(i),87-i*24,on(17+i*2,29)*.69,9*wave(i)))
 }
 if(v===4){const open=on(11,29,1.8);rect(271,119,89,49,6,coral);rect(308,118,15,50,1,gold);at(314+42*open,110-59*open,1,40*open,()=>{rect(-48,-8,96,18,4,'#c74a37');rect(-7,-9,14,18,1,gold);heart(0,-10,.89)});book(298,116-open*37,open*1.13,0,(t/4)%1);star(297,49,open*.89,8*w(3))}
 e(237+7*w(4),136-12*abs(w(4)),12,11,'#f1ba85',ink);each(58,i=>dot((i*149+t*5+4*wave(i))%480,(i*61+t*(6+i%7))%204,1+i%3*.48,'#ffffffbf'));
 party(311,91,76,20,29)
}
const catalog=[
 [bakery,'책빵 가게',['오늘의 책빵','도망치는 모닝빵','바게트 책갈피','한 겹 한 겹 팬케이크','별 쿠키 다섯 개'],[22,18,18,21,21]],
 [constellations,'별빛 서재',['문장으로 그린 별자리','은하수를 나는 새','불 켜진 작은 집','마음의 별자리','별바다 돛단배'],[21,22,22,21,22]],
 [octo,'바다 도서관',['여덟 번째 팔의 비밀','문어 우편국','여덟 색연필','바닷속 지휘자','바다꽃 한 다발'],[20,12,21,14,21]],
 [kitten,'고양이 사서',['책갈피를 잡아라','실타래 미로','발자국 한 줄','나비도 독서 중','낮잠 속의 편지'],[7,13,17,21,13]],
 [whale,'고래의 항해',['고래가 찾은 한 쪽','물방울 대출실','편지를 실은 돛단배','무지개 분수','아기 고양이 선단'],[20,20,17,18,19]],
 [greenhouse,'책나무 온실',['한 장씩 자라는 온실','사과가 데굴데굴','편지가 열렸어요','해바라기와 꿀벌','별이 자라는 밤'],[23,20,17,19,22]],
 [press,'고슴도치 인쇄소',['거꾸로 된 물음표','도장 찍는 발바닥','나비의 두 날개','금박을 입힌 책','꽃 한 송이 우표'],[12,26,26,26,26]],
 [railway,'책등 열차',['다음 역은 목차입니다','별을 태우는 야간열차','숲속 친구들의 소풍','편지를 전하는 역','꽃이 피는 객차'],[13,17,15,12,17]],
 [origami,'종이 비행장',['여백을 나는 비행기','비행기에서 종이배로','꼬마 비행단','토끼에게 온 편지','종이 나비의 첫날'],[15,18,16,23,23]],
 [fireflies,'반딧불 독서실',['꾸벅꾸벅 야간 근무','유리병 속 작은 불빛','전구를 켜는 친구들','토끼의 징검다리','하트 모양 비행'],[16,13,12,17,16]],
 [winter,'눈 내리는 마을',['책 읽는 눈사람','다섯 개의 촛불','스노볼 속 토끼','마시멜로 네 친구','상자 속 첫 그림책'],[20,20,20,14,21]]
];
const series=catalog.flatMap(([paint,world,titles,poses],group)=>titles.map((name,i)=>({paint,world,group,name,i,poster:poses[i]})));
series.push({name:'도망친 별 책갈피',world:'부엉이 사서',group:11,poster:16.05});
function render(ctx,id,sec){
 const film=series[id];if(!film.paint)throw Error('The owl uses its original vector shot');
 g=ctx;t=sec;v=film.i;
 g.save();g.setTransform(g.canvas.width/480,0,0,g.canvas.height/200,0,0);
 g.lineCap='round';g.lineJoin='round';
 try{film.paint()} finally{g.restore()}
}
return {series,render}
}

// The whole shot lives in the same coordinate system as the original owl.
// Frame poses depend only on time, so seeking, pausing and looping agree.
function animateStudy(svg){
 const el=name=>svg.querySelector('#tale-'+name);
 const actors=Object.fromEntries(Array.from(svg.querySelectorAll('[id^="tale-"]'),node=>[node.id.slice(5),node]));
 const put=(node,key,v)=>node.setAttribute(key,v);
 const tr=(name,t)=>put(actors[name],'transform',t);
 const num=n=>Math.round(n*1000)/1000;
 const alpha=(name,a)=>put(actors[name],'opacity',num(Math.min(1,Math.max(0,a))));
 const pos=(x,y,r=0,k=1)=>'translate('+num(x)+' '+num(y)+') rotate('+num(r)+') scale('+num(k)+')';
 const mix=(a,b,t)=>a+(b-a)*t;
 const clamp=x=>Math.max(0,Math.min(1,x));
 const ease=x=>x*x*(3-2*x);
 const fade=(t,a,b)=>ease(clamp((t-a)/(b-a)));
 const pulse=(t,a,b,c,d)=>fade(t,a,b)*(1-fade(t,c,d));
 const tau=Math.PI*2, wave=(t,cycles=1,phase=0)=>Math.sin(t*tau*cycles/30+phase);
 function interpolate(keys,t,smooth=false){
  let j=1;
  while(j<keys.length-1&&keys[j][0]<t)j++;
  const a=keys[j-1],b=keys[j],c=keys[j-2]||a,d=keys[j+1]||b;
  const u=clamp((t-a[0])/(b[0]-a[0])),v=ease(u);
  return a.slice(1).map((x,i)=>{
   const k=i+1;
   if(!smooth)return mix(x,b[k],v);
   // Centred tangents keep flight paths continuous, with a gentle stop at turns.
   const p=(b[k]-x)*(x-c[k])>0?(b[k]-c[k])*.42:0;
   const q=(d[k]-b[k])*(b[k]-x)>0?(d[k]-x)*.42:0;
   return mix(x,b[k],v)+u*(1-u)*((1-u)*p-u*q);
  });
 }
 const pin=[
  [0,143,126,10,.76],[1.35,143,126,10,.76],[1.85,145,119,15,.82],[2.15,143,126,10,.76],
  [2.74,140,118,-9,.95],[3.28,158,68,26,1.12],[3.9,190,17,16,1.06],[4.28,174,2,-14,1.04],
  [5,98,-7,-14,1],[5.68,34,19,-35,1.07],[6.2,20,58,-9,1.02],
  [6.7,28,96,4,.94],[7,28,115,6,.82],[7.53,28,115,6,.82],[7.92,46,89,32,.92],
  [8.26,42,98,13,.85],[8.55,49,76,12,1],[9,89,6,40,1.08],[9.56,154,-7,12,1],
  [10.04,205,21,26,1.08],[10.44,214,63,6,1.02],[10.75,212,79,-6,.94],
  [11.04,212,69,5,1],[11.28,212,79,3,.98],[12.1,212,79,0,.97],
  [12.44,206,67,-17,1],[12.75,200,81,-5,.94],[13.12,199,79,-7,.96],
  [13.54,199,43,-14,1],[14.12,169,1,-27,1.04],[14.48,144,-10,-17,.98],
  [14.89,120,2,0,.94],[15.18,120,-3,7,1],[15.5,120,2,0,.96],
  [19.95,120,2,0,.96],[20.32,121,1,9,.98],[20.7,118,2,-8,.98],
  [21.08,120,2,1,.98],[21.38,122,-2,13,1.07],[21.76,160,-13,60,1.12],
  [22.08,194,2,115,1.03],[22.48,204,33,179,1.08],[22.9,186,73,244,1.14],
  [23.38,150,112,331,1.04],[23.66,143,124,370,.8],[24,140,108,350,.97],
  [24.36,143,126,370,.76],[24.6,144,120,376,.81],[24.9,143,126,370,.76],[30,143,126,370,.76]
 ];
 const gaze=[
  [0,-5,5],[.42,-4,5],[1.25,5,5],[1.47,-5,6],[2.16,5,6],[2.7,5,6],
  [3.33,8,1],[3.9,7,-6],[4.42,6,-6],[5,-2,-7],[5.7,-7,-4],[6.18,-8,1],[6.82,-7,5],
  [7.8,-8,3],[8.87,-7,5],[9.36,-7,4],[10.12,2,6],[10.55,-5,6],[11.06,5,5],
  [11.82,6,6],[12.63,-2,6],[13.36,-6,6],[14,0,6],[14.8,6,4],
  [15.38,3,1],[16.2,-3,-1],[16.77,3,-1],[17.22,0,2],[18,-5,5],[18.6,2,5],
  [19.2,0,-8],[20.3,0,-7],[21.66,0,1],[22.26,8,-4],[22.89,8,2],[23.61,3,7],
  [24.75,3,6],[25.4,0,1],[27.82,1,1],[28.22,5,5],[28.85,4,5],[30,-5,5]
 ];
 const head=[
  [0,0,0,-2],[.92,0,1,1],[1.65,-2,0,-4],[2.38,1,1,3],[2.85,2,2,5],
  [3.36,0,-6,-1],[3.73,3,-5,5],[4.46,5,-5,9],[5.03,0,-4,0],[5.88,-7,-3,-11],
  [6.8,-11,0,-8],[7.62,-10,3,4],[8.14,-12,1,-6],[8.92,-12,1,-9],
  [9.54,-9,2,8],[10.47,-1,1,1],[11.34,3,-1,4],[12.04,4,2,6],[13.4,-3,1,-4],
  [14.34,0,1,2],[15.28,1,-1,0],[16.07,2,-1,2],[16.75,0,-2,-2],[17.45,1,0,1],
  [18.38,0,1,0],[19,0,1,0],[19.48,0,-3,-5],[19.9,1,-2,5],[20.3,0,-2,-4],
  [20.72,-1,-6,2],[20.95,1,-4,-2],[21.31,0,-7,0],[21.56,0,10,-3],
  [21.84,1,-1,3],[22.13,3,1,6],[22.62,4,-3,8],[23.4,1,2,3],
  [23.73,0,4,2],[24.22,0,1,0],[24.87,1,1,3],[25.54,0,-3,0],
  [26,0,2,-3],[26.54,0,-2,-4],[27.2,0,1,-5],[27.73,0,-1,2],[28.66,2,1,3],[30,0,0,-2]
 ];
 const loupe=[
  [11.1,182,112,0],[11.58,171,94,1.03],[12.1,146,106,1],[13.31,102,110,1],
  [14.14,124,113,1],[14.87,148,89,1],[15.35,149,58,1.08],[16.05,152,59,1.12],
  [16.84,147,58,1.13],[17.48,148,59,1.08],[18.07,144,91,1],[18.7,176,105,.91],[19.16,182,116,0]
 ];
 const leftWing=[[0,0,0,0],[3,0,0,0],[3.42,-6,-2,29],[4,-1,0,7],[5.78,0,0,0],[6.72,-8,-1,44],[7.22,-6,-2,61],[8.8,-4,0,37],
 [9.34,-3,-10,113],[9.68,-5,-9,133],[9.94,-3,-10,113],[10.21,-5,-8,130],[10.78,0,0,0],[18.9,0,0,0],[19.83,-4,-3,14],[20.85,-4,-4,34],[21.35,-3,-6,50],[21.63,-8,4,85],[22.38,-5,0,29],[23.37,0,0,0],[24.3,0,0,0],[25.6,8,0,-28],[27.7,6,0,-26],[29,0,0,0]];
 const blinkTimes=[1.45,2.55,4.06,6.68,8.72,10.33,12.73,14.48,16.51,18.47,19.87,22,24.44,28.46];
 const scenes=[...el('trail').children],dust=[...el('dust').children],joy=[...el('joy').children];
 const star=el('star'),layerBack=el('back'),layerFront=el('front');
 function flutter(t){
  const turn=[.52,2.32,10.13,28.06].map(start=>(t-start)/.94).find(u=>u>=0&&u<=1);
  alpha('leaf',turn===undefined?0:pulse(turn,0,.07,.9,1));
  if(turn===undefined)return 0;
  const u=ease(turn),x=Math.cos(u*Math.PI),y=Math.sin(u*Math.PI);
  put(actors.leaf,'d','M119 121 Q'+num(119+22*x)+' '+num(99-3*y)+' '+num(119+49*x)+' '+num(104-29*y)+' L'+num(119+47*x)+' '+num(134-27*y)+' Q'+num(119+15*x)+' '+num(132-13*y)+' 119 145Z');
  return Math.sin(u*Math.PI);
 }
 function frame(t){
  const breathe=wave(t,8)*1.12;
  const [hx,hy,tilt]=interpolate(head,t,true);
  const surprise=pulse(t,3.06,3.31,4.06,4.62),tickle=pulse(t,20.12,20.47,21.75,22.05);
  const smile=pulse(t,25.43,25.74,27.28,27.65);
  const blink=Math.max(smile,tickle,...blinkTimes.map(at=>pulse(t,at-.11,at-.016,at+.017,at+.117)));
  const [x,y]=interpolate(gaze,t,true);
  tr('owl','translate(0 '+num(breathe)+')');
  tr('head','translate('+num(hx)+' '+num(hy)+') rotate('+num(tilt)+' 119 100)');
  tr('pupil',pos(x,y,0,1+.16*surprise+.12*pulse(t,19,19.34,20.03,20.4)));
  tr('lid','scale(1 '+num(1-.944*blink)+')');alpha('lid',1-Math.max(smile,tickle));
  alpha('smile',Math.max(smile,tickle));tr('smile',tickle>.1?'translate(0 5) scale(1 -1)':'');
  alpha('mouth',Math.max(surprise,pulse(t,20.28,20.5,21.63,22),pulse(t,7.34,7.82,8.2,8.7)));
  const wing=flutter(t),[lx,ly,lr]=interpolate(leftWing,t,true);
  tr('left','translate('+num(lx*.46)+' '+num(ly*.55)+') rotate('+num(lr)+' 65 101)');
  const [mx,my,size]=interpolate(loupe,t,true);
  const sneeze=pulse(t,20.15,21.54,21.73,23.28),press=pulse(t,24.65,25.25,27.6,28.12);
  const handX=166+mix(-13*wing+6*surprise-6*press+7*sneeze,9+(mx-148)*.31,clamp(size));
  const handY=119+mix(-11*wing-8*surprise-13*sneeze,1+Math.min(0,my-85)*.18,clamp(size));
  const ang=Math.atan2(my-handY,handX-mx)*180/Math.PI;
  tr('right','translate('+num(handX-166)+' '+num(handY-119)+') rotate('+num(29*wing-30*surprise+22*press-68*sneeze-22*size)+' 166 119)');
  alpha('lens',clamp(size*4));tr('lens',pos(mx,my,0,Math.max(.01,size)));
  tr('focus','scale(1.57) translate('+num(-mx)+' '+num(-my)+')');
  const len=Math.max(30,Math.hypot(handX-mx,handY-my)/Math.max(.8,size)+5);
  tr('handle','rotate('+num(-90-ang)+') translate(0 22) scale(1 '+num((len-22)/41)+') translate(0 -22)');
  const grip=pulse(t,11.17,11.72,18.47,19.07);
  tr('grip',pos(handX,handY,-ang-90,grip));alpha('grip',grip);
  const puzzled=pulse(t,8.84,9.23,10.43,10.89);
  alpha('question',puzzled);tr('question',pos(28,33+wave(t,10)*2,-13+wave(t,10)*6,.6+.4*puzzled));
  alpha('startled',surprise);
  const puff=fade(t,21.43,22.23);
  alpha('puff',.87*pulse(t,21.43,21.55,21.68,22.23));tr('puff',pos(119-39*puff,95+33*puff,-16*puff,puff*1.38));
  let [sx,sy,angle,sz]=interpolate(pin,t,true);
  const riding=pulse(t,14.58,14.9,21.26,21.65);
  sx+=riding*(hx+Math.sin(tilt*Math.PI/180)*98);
  sy+=riding*(hy+breathe+.014*tilt*tilt);
  angle+=tilt*riding;
  const fixing=Math.max(1-fade(t,2.31,3.18),fade(t,23.1,24.4));
  const layer=t>6.48&&t<8.32?layerBack:layerFront;
  if(star.parentNode!==layer)layer.append(star);
  tr('star',pos(sx,sy,angle,sz));
  tr('ribbon','rotate('+num((1-fixing)*(wave(t,30)*12+wave(t,15)*6))+' 0 6)');
  const sparkle=Math.max(pulse(t,2.7,3.15,6.28,6.65),pulse(t,8.26,8.7,10.53,11.05),pulse(t,13.21,13.8,14.8,15.25),pulse(t,21.35,21.7,23.61,24.03));
  alpha('trail',sparkle);
  if(sparkle>0)scenes.forEach((node,i)=>{
   const [a,b]=interpolate(pin,t-(i+1)*.049,true),k=(1-i*.073);
   put(node,'transform',pos(a+4*wave(t,9,i*4),b+4*wave(t,12,i*7),i*6,k*(i%3?1:.86)));
   put(node,'opacity',num(k*(.66+.33*wave(t,24,i))));
  });
  const glow=fade(t,24.46,25.55);
  put(actors.ink,'stroke-dasharray',num(glow)+' 1');alpha('ink',glow*(1-fade(t,27.4,28.2)));
  alpha('joy',pulse(t,24.58,25.08,27.06,27.94));
  if(t>24.54&&t<28)joy.forEach((node,i)=>{
   const a=i*.53,spread=fade(t,24.65+i*.037,26.02+i*.037),r=54+37*spread;
   put(node,'transform',pos(119+Math.cos(a)*r,78+Math.sin(a)*r*.72,0,.85+.41*wave(t,16,i*3.5)));
   put(node,'opacity',num(.68+wave(t,13,i)*.32));
  });
  tr('flame','translate(1 36) skewX('+num(wave(t,17)*5)+') scale(1 '+num(.97+.073*wave(t,21))+') translate(-1 -36)');
  alpha('light',.77+.12*wave(t,14)+.11*wave(t,25));tr('steam',pos(wave(t,8)*2,wave(t,9)*3,wave(t,6)*6));alpha('steam',.55+.18*wave(t,9));
  const comet=fade(t,12.48,13.91);tr('comet',pos(-10-95*comet,-4+49*comet));alpha('comet',pulse(t,12.55,12.77,13.57,13.9));
  dust.forEach((node,i)=>{
   const px=(i*103+50)%467-115, py=(i*37+23)%134-20;
   put(node,'cx',num(px+5*wave(t,2+i%2,i*2)));
   put(node,'cy',num(py+7*wave(t,2+i%3,i)));
   put(node,'opacity',num(.43+.37*wave(t,5+i%3,i*.6)));
  });
 }
 return frame;
}

const studyArt=`<svg xmlns="http://www.w3.org/2000/svg" id="study" viewBox="-118 -31 474 198" preserveAspectRatio="xMidYMid slice" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round" fill="none">
<defs>

  <radialGradient id="tale-halo"><stop stop-color="#ffda79" stop-opacity=".95"/><stop offset="1" stop-color="#ffd886" stop-opacity="0"/></radialGradient>
  <linearGradient id="tale-coat" x2=".3" y2="1"><stop stop-color="#b7773d"/><stop offset="1" stop-color="#854a2b"/></linearGradient>
  <linearGradient id="tale-page" x1="0" y1="1" x2=".3" y2="0"><stop stop-color="#f0d6a4"/><stop offset="1" stop-color="#fff9e7"/></linearGradient>
  <g id="tale-eye">
   <ellipse cy="1" rx="23" ry="22.5" fill="#fffdf1"/>
   <g id="tale-lid">
    <g id="tale-pupil"><ellipse rx="10.6" ry="12.7" fill="#35251f"/><ellipse cy="6" rx="7.3" ry="4.8" fill="#875231"/>
     <circle cx="-3.2" cy="-4.4" r="4" fill="#fff"/><circle cx="4.4" cy="2.6" r="1.9" fill="#fff8d8"/>
    </g>
   </g><path id="tale-smile" d="M-10 5Q0-8 10 5" stroke="#493029" stroke-width="4" opacity="0"/>
   <circle r="23.5" fill="none" stroke="#1b5048" stroke-width="4.4"/>
   <path d="M-18 -9Q-14 -17 -6 -19" stroke="#b4dac8" stroke-width="2.4" stroke-linecap="round"/>
  </g>
  <path id="tale-spark" d="M0-10Q1-1 7 0Q1 1 0 10Q-1 1-7 0Q-1-1 0-10Z" fill="#e4a12d"/>

 <linearGradient id="nightwall" x2="0" y2="1"><stop stop-color="#134d4b"/><stop offset="1" stop-color="#447a67"/></linearGradient>
 <linearGradient id="moonlight" x2=".22" y2="1"><stop stop-color="#162d4d"/><stop offset=".68" stop-color="#467d90"/><stop offset="1" stop-color="#acb89e"/></linearGradient>
 <linearGradient id="walnut" x2=".08" y2="1"><stop stop-color="#80523d"/><stop offset=".1" stop-color="#b57d4d"/><stop offset=".6" stop-color="#dfa665"/><stop offset="1" stop-color="#af7247"/></linearGradient>
 <linearGradient id="brass" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#f6c76c"/><stop offset=".5" stop-color="#fff2b1"/><stop offset="1" stop-color="#b77932"/></linearGradient>
 <linearGradient id="stargold" x1="0" y1="0" x2=".1" y2="1"><stop stop-color="#fffaae"/><stop offset=".6" stop-color="#ffda52"/><stop offset="1" stop-color="#ffa12d"/></linearGradient>
 <radialGradient id="warm"><stop stop-color="#ffea91" stop-opacity=".92"/><stop offset="1" stop-color="#fabe52" stop-opacity="0"/></radialGradient>
 <radialGradient id="shade"><stop offset=".65" stop-color="#193433" stop-opacity="0"/><stop offset="1" stop-color="#10262d" stop-opacity=".35"/></radialGradient>
 <radialGradient id="behindhead"><stop stop-color="#fff4bb"/><stop offset="1" stop-color="#ede5b8" stop-opacity="0"/></radialGradient>
 <linearGradient id="haze" x2="0" y2="1"><stop stop-color="#fce9ac" stop-opacity=".4"/><stop offset=".97" stop-color="#ffe7ae" stop-opacity="0"/></linearGradient>
 <path id="glint" d="M0-8C.8-1 2-1 6 0C2 .8 1 1 0 8C-1 1-2 1-6 0C-2-1-1-1 0-8" fill="#ffed9f"/>
 <path id="windowPane" d="M-98 103V35A51 51 0 0 1 4 35V103Z"/>
 <clipPath id="wclip"><use href="#windowPane"/></clipPath>
 <clipPath id="loupeclip"><circle r="21.8"/></clipPath>
 <g id="fir"><path d="M0-52L-8-30L-4-32L-13-15L-7-17L-16-1H16L7-17L13-15L4-32L8-30Z"/></g>
 <g id="potted-leaf"><path d="M0 0Q-12-16 0-33Q13-17 0 0" fill="currentColor" stroke="#214b40" stroke-width="1.4"/><path d="M0-2V-26" stroke="#e1e599" opacity=".45"/></g>
 <g id="star-pin">
  <circle r="29" fill="url(#warm)"/>
  <path id="tale-ribbon" d="M-4 6L-5 25L-.2 21L4 25L4 6" stroke="#963e29" stroke-width="1.3" fill="#d94d36"/>
  <path d="M-3-10Q0-18 3-10L5-6L11-5Q17-4 12 1L8 5L9 10Q10 16 4 13L0 11L-5 13Q-10 15-9 9L-8 5L-12 1Q-17-4-11-5L-5-6Z" fill="url(#stargold)" stroke="#b56a21" stroke-width="1.5"/>
  <path d="M-11-3L-4-4Q-3-4 0-11" stroke="#ffffdc" stroke-width="1.6"/>
  <g fill="#693919"><ellipse rx="1.3" ry="1.8" cx="-4" cy="1"/><ellipse rx="1.3" ry="1.8" cx="4" cy="1"/></g>
  <path d="M-1.6 3Q0 5.4 1.6 3" stroke="#7c471d" stroke-width="1"/>
  <path d="M-7 3H-6M6 3H7" stroke="#f58653" stroke-width="2"/>
 </g>
</defs>
<!-- Moonlight through the arched window -->
<rect x="-119" y="-32" width="476" height="200" fill="url(#nightwall)"/>
<path d="M20-31V128M37-31V128M54-31V128M71-31V128M88-31V128M105-31V128M122-31V128M139-31V128M156-31V128M173-31V128M190-31V128M207-31V128" stroke="#123d39" stroke-width="1.4" opacity=".34"/>
<rect x="12" y="-25" width="210" height="6" fill="#184543"/>
<path d="M12-20H219" stroke="#e3bd7e" opacity=".3"/>
<ellipse cx="122" cy="76" rx="116" ry="111" fill="url(#behindhead)" opacity=".48"/>
<g id="room-window">
<use href="#windowPane" stroke="#183a38" stroke-width="18"/>
<use href="#windowPane" stroke="#98684b" stroke-width="11"/>
<use href="#windowPane" stroke="#e3ac60" stroke-width="2" fill="url(#moonlight)"/>
<g clip-path="url(#wclip)">
 <circle cx="-65" cy="15" r="32" fill="url(#warm)" opacity=".34"/>
 <path d="M-65 1A14 14 0 1 0-50 21A15 15 0 0 1-65 1" fill="#fff2bc"/>
 <g fill="#ffefbb">
  <circle cx="-36" cy="14" r="1.1"/><circle cx="-48" cy="-2" r="1"/><circle cx="-76" cy="39" r=".9"/><circle cx="-23" cy="32" r="1.3"/>
  <circle cx="-82" cy="12" r=".8"/><circle cx="-37" cy="25" r=".7"/><circle cx="-20" cy="9" r=".8"/><circle cx="-15" cy="49" r=".9"/>
  <use href="#glint" transform="translate(-30 5) scale(.57)"/><use href="#glint" transform="translate(-46 33) scale(.52)"/>
 </g>
 <g id="tale-comet" stroke="#fdf7cd"><path d="M0 0L24-12" opacity=".7"/><circle r="1.1" fill="#fffedd"/></g>
 <path d="M-100 75Q-57 34 4 66V112H-103Z" fill="#456978"/>
 <path d="M-100 68Q-72 51-30 75L7 59V110H-100" fill="#365b62"/>
 <g fill="#21494c"><use href="#fir" x="-90" y="96"/><use href="#fir" x="-19" y="89"/><use href="#fir" x="-4" y="96"/>
  <path d="M-72 96V80L-61 69L-50 80V96M-57 76V68H-53V78"/></g>
 <g fill="#ffe49d"><rect x="-65" y="80" width="3" height="5"/><rect x="-60" y="80" width="3" height="5"/></g>
 <path d="M-105 91Q-52 83 8 92V109H-105Z" fill="#163a3c"/>
 <path d="M-95 55H6M-45-20V111" stroke="#183c41" stroke-width="4"/>
 <path d="M-95 57H6M-43-20V111" stroke="#8c8758" stroke-width="1.3"/>
</g>
<path d="M-109 102H14V109H-109Z" stroke="#573f33" stroke-width="2" fill="#a77448"/>
<path d="M-108 103H13" stroke="#eab675" stroke-width="2"/>
</g>
<!-- Shelves -->
<g>
 <rect x="221" y="-35" width="138" height="173" fill="#4a3d33"/>
 <rect x="229" y="-30" width="134" height="160" fill="#2b3633"/>
 <g transform="translate(232 25) rotate(0)"><rect y="-30" width="8" height="30" rx="1.7" fill="#c08b47" stroke="#46352a"/><path d="M2 -25h4M2 -6h4M2 -9h4" stroke="#eed594" opacity=".72"/><path d="M2 -2V-27" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(241 25) rotate(0)"><rect y="-37" width="11" height="37" rx="1.7" fill="#37786b" stroke="#46352a"/><path d="M2 -32h7M2 -6h7M2 -9h7" stroke="#eed594" opacity=".72"/><path d="M2 -2V-34" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(253 25) rotate(0)"><rect y="-44" width="14" height="44" rx="1.7" fill="#9c4c40" stroke="#46352a"/><path d="M2 -39h10M2 -6h10M2 -9h10" stroke="#eed594" opacity=".72"/><path d="M2 -2V-41" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(268 25) rotate(0)"><rect y="-51" width="10" height="51" rx="1.7" fill="#67718d" stroke="#46352a"/><path d="M2 -46h6M2 -6h6M2 -9h6" stroke="#eed594" opacity=".72"/><path d="M2 -2V-48" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(279 25) rotate(0)"><rect y="-35" width="13" height="35" rx="1.7" fill="#639284" stroke="#46352a"/><path d="M2 -30h9M2 -6h9M2 -9h9" stroke="#eed594" opacity=".72"/><path d="M2 -2V-32" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(296 25) rotate(9)"><rect y="-42" width="9" height="42" rx="1.7" fill="#c08450" stroke="#46352a"/><path d="M2 -37h5M2 -6h5M2 -9h5" stroke="#eed594" opacity=".72"/><path d="M2 -2V-39" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(315 25) rotate(0)"><rect y="-49" width="12" height="49" rx="1.7" fill="#a4543b" stroke="#46352a"/><path d="M2 -44h8M2 -6h8M2 -9h8" stroke="#eed594" opacity=".72"/><path d="M2 -2V-46" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(328 25) rotate(0)"><rect y="-33" width="8" height="33" rx="1.7" fill="#456065" stroke="#46352a"/><path d="M2 -28h4M2 -6h4M2 -9h4" stroke="#eed594" opacity=".72"/><path d="M2 -2V-30" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(337 25) rotate(0)"><rect y="-40" width="11" height="40" rx="1.7" fill="#c08b47" stroke="#46352a"/><path d="M2 -35h7M2 -6h7M2 -9h7" stroke="#eed594" opacity=".72"/><path d="M2 -2V-37" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(349 25) rotate(0)"><rect y="-47" width="14" height="47" rx="1.7" fill="#37786b" stroke="#46352a"/><path d="M2 -42h10M2 -6h10M2 -9h10" stroke="#eed594" opacity=".72"/><path d="M2 -2V-44" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(364 25) rotate(0)"><rect y="-31" width="10" height="31" rx="1.7" fill="#9c4c40" stroke="#46352a"/><path d="M2 -26h6M2 -6h6M2 -9h6" stroke="#eed594" opacity=".72"/><path d="M2 -2V-28" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(375 25) rotate(0)"><rect y="-38" width="13" height="38" rx="1.7" fill="#67718d" stroke="#46352a"/><path d="M2 -33h9M2 -6h9M2 -9h9" stroke="#eed594" opacity=".72"/><path d="M2 -2V-35" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(232 89) rotate(0)"><rect y="-43" width="9" height="43" rx="1.7" fill="#67718d" stroke="#46352a"/><path d="M2 -38h5M2 -6h5M2 -9h5" stroke="#eed594" opacity=".72"/><path d="M2 -2V-40" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(242 89) rotate(0)"><rect y="-50" width="12" height="50" rx="1.7" fill="#639284" stroke="#46352a"/><path d="M2 -45h8M2 -6h8M2 -9h8" stroke="#eed594" opacity=".72"/><path d="M2 -2V-47" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(258 89) rotate(12)"><rect y="-34" width="8" height="34" rx="1.7" fill="#c08450" stroke="#46352a"/><path d="M2 -29h4M2 -6h4M2 -9h4" stroke="#eed594" opacity=".72"/><path d="M2 -2V-31" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(276 89) rotate(0)"><rect y="-41" width="11" height="41" rx="1.7" fill="#a4543b" stroke="#46352a"/><path d="M2 -36h7M2 -6h7M2 -9h7" stroke="#eed594" opacity=".72"/><path d="M2 -2V-38" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(288 89) rotate(0)"><rect y="-48" width="14" height="48" rx="1.7" fill="#456065" stroke="#46352a"/><path d="M2 -43h10M2 -6h10M2 -9h10" stroke="#eed594" opacity=".72"/><path d="M2 -2V-45" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(303 89) rotate(0)"><rect y="-32" width="10" height="32" rx="1.7" fill="#c08b47" stroke="#46352a"/><path d="M2 -27h6M2 -6h6M2 -9h6" stroke="#eed594" opacity=".72"/><path d="M2 -2V-29" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(314 89) rotate(0)"><rect y="-39" width="13" height="39" rx="1.7" fill="#37786b" stroke="#46352a"/><path d="M2 -34h9M2 -6h9M2 -9h9" stroke="#eed594" opacity=".72"/><path d="M2 -2V-36" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(328 89) rotate(0)"><rect y="-46" width="9" height="46" rx="1.7" fill="#9c4c40" stroke="#46352a"/><path d="M2 -41h5M2 -6h5M2 -9h5" stroke="#eed594" opacity=".72"/><path d="M2 -2V-43" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(338 89) rotate(0)"><rect y="-30" width="12" height="30" rx="1.7" fill="#67718d" stroke="#46352a"/><path d="M2 -25h8M2 -6h8M2 -9h8" stroke="#eed594" opacity=".72"/><path d="M2 -2V-27" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(351 89) rotate(0)"><rect y="-37" width="8" height="37" rx="1.7" fill="#639284" stroke="#46352a"/><path d="M2 -32h4M2 -6h4M2 -9h4" stroke="#eed594" opacity=".72"/><path d="M2 -2V-34" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(360 89) rotate(0)"><rect y="-44" width="11" height="44" rx="1.7" fill="#c08450" stroke="#46352a"/><path d="M2 -39h7M2 -6h7M2 -9h7" stroke="#eed594" opacity=".72"/><path d="M2 -2V-41" stroke="#f4e3ba" opacity=".22"/></g><g transform="translate(372 89) rotate(0)"><rect y="-51" width="14" height="51" rx="1.7" fill="#a4543b" stroke="#46352a"/><path d="M2 -46h10M2 -6h10M2 -9h10" stroke="#eed594" opacity=".72"/><path d="M2 -2V-48" stroke="#f4e3ba" opacity=".22"/></g>
 <path d="M224-31V131M220 32H362M220 96H362" stroke="#352f28" stroke-width="12"/>
 <path d="M224-31V131M220 30H362M220 94H362" stroke="#855838" stroke-width="8"/>
 <path d="M222-31V131M222 27H362M222 91H362" stroke="#cb9357" stroke-width="1.7"/>
 <rect x="218" y="-31" width="141" height="156" fill="#142e30" opacity=".18"/>
</g>
<rect x="-118" y="-31" width="474" height="159" fill="url(#shade)"/>
<path d="M-12-31C46 4 76-2 119-21C157 0 203 5 230-28" stroke="#293d34" stroke-width="1.5"/>
<g fill="#fbd07d"><circle cx="18" cy="-17" r="2.3"/><circle cx="39" cy="-12" r="2.6"/><circle cx="65" cy="-9" r="2.6"/><circle cx="88" cy="-11" r="2.1"/><circle cx="151" cy="-9" r="2.1"/><circle cx="178" cy="-7" r="2.6"/><circle cx="201" cy="-10" r="2.5"/></g>
<g fill="url(#warm)" opacity=".58"><circle cx="39" cy="-12" r="13"/><circle cx="65" cy="-9" r="14"/><circle cx="178" cy="-7" r="12"/><circle cx="201" cy="-10" r="17"/></g>
<!-- Writing table and objects at its edges -->
<path d="M-118 119Q110 112 356 119L357 170H-119Z" fill="url(#walnut)" stroke="#563a29" stroke-width="2"/>
<path d="M-118 124Q100 120 355 124M-113 150Q-43 151 13 149M218 152Q303 150 344 151M-118 161Q134 158 359 161" stroke="#7b4420" opacity=".35"/>
<path d="M-100 142L28 144M72 159L128 157M252 158L311 157M227 136L328 139" stroke="#ffd082" opacity=".63"/>
<ellipse cx="102" cy="139" rx="216" ry="31" fill="url(#warm)"/>
<ellipse cx="118" cy="144" rx="129" ry="9" fill="#713a25" opacity=".46"/>
<ellipse cx="118" cy="145" rx="100" ry="6" fill="#613521" opacity=".45"/>
<g id="room-plant" transform="translate(303 118)">
 <ellipse cx="1" cy="18" rx="32" ry="5" fill="#674635" opacity=".5"/>
 <use href="#potted-leaf" color="#71924d" transform="translate(-6 -14) rotate(-63) scale(1.4)"/>
 <use href="#potted-leaf" color="#50865b" transform="translate(7 -17) rotate(52) scale(1.48)"/>
 <use href="#potted-leaf" color="#648f53" transform="translate(1 -12) rotate(-12) scale(1.86)"/>
 <use href="#potted-leaf" color="#90ad5a" transform="translate(0 -12) rotate(20) scale(1.4)"/>
 <use href="#potted-leaf" color="#b0be64" transform="translate(0 -12) rotate(-37) scale(1.28)"/>
 <path d="M-21-14L-16 12Q-16 21 15 15L21-14Z" fill="#ca6e41" stroke="#583d31" stroke-width="2"/>
 <path d="M-23-18Q-26-12-22-9Q0-4 22-9Q26-12 23-18Z" fill="#efa368" stroke="#734126" stroke-width="2"/>
 <path d="M-16-3Q0 1 16-3" stroke="#f5bf81" stroke-width="2"/>
</g>
<g id="room-cup" transform="translate(-53 120)">
 <ellipse rx="34" ry="5" cy="20" fill="#593825" opacity=".5"/>
 <ellipse rx="31" ry="5" cy="16" fill="#e3c499" stroke="#754a2e" stroke-width="2"/>
 <path d="M-18-7Q-35-12-30 1Q-28 8-16 7" stroke="#73432d" stroke-width="8"/><path d="M-18-7Q-35-12-30 1Q-28 8-16 7" stroke="#fff0d8" stroke-width="4"/>
 <path d="M-21-13Q-22 17-4 17H5Q20 16 21-13Z" fill="#f5dfb3" stroke="#674328" stroke-width="2"/>
 <ellipse rx="21" ry="5.5" cy="-13" fill="#fff9d9" stroke="#714d2e" stroke-width="1.8"/>
 <ellipse rx="17.7" ry="3" cy="-12" fill="#884c2c"/>
 <path d="M-18-3Q-2 2 18-3" stroke="#ce9956" stroke-width="1.7"/>
 <use href="#glint" transform="translate(0 6) scale(.7)" stroke="#b97437"/>
 <g stroke="#fffbdc" stroke-width="2.1" id="tale-steam"><path d="M-7-20C-19-30 1-32-7-43"/><path d="M4-19C-3-29 12-30 5-38"/></g>
</g>
<g id="tale-dust"><circle fill="#ffe997" r="0.48"/><circle fill="#ffe997" r="0.8200000000000001"/><circle fill="#ffe997" r="1.1600000000000001"/><circle fill="#ffe997" r="0.48"/><circle fill="#ffe997" r="0.8200000000000001"/><circle fill="#ffe997" r="1.1600000000000001"/><circle fill="#ffe997" r="0.48"/><circle fill="#ffe997" r="0.8200000000000001"/><circle fill="#ffe997" r="1.1600000000000001"/><circle fill="#ffe997" r="0.48"/><circle fill="#ffe997" r="0.8200000000000001"/><circle fill="#ffe997" r="1.1600000000000001"/><circle fill="#ffe997" r="0.48"/><circle fill="#ffe997" r="0.8200000000000001"/><circle fill="#ffe997" r="1.1600000000000001"/><circle fill="#ffe997" r="0.48"/><circle fill="#ffe997" r="0.8200000000000001"/><circle fill="#ffe997" r="1.1600000000000001"/><circle fill="#ffe997" r="0.48"/></g>
<g id="tale-back"></g>
<g stroke="#985635" stroke-width="2">
   <rect x="173" y="127" width="58" height="15" fill="#ba6242" rx="4"/>
   <path d="M182 130H228V139H182Q178 135 182 130" fill="#ffedbc" stroke="none"/>
   <path d="M186 134H226" stroke="#dda875" stroke-width="1.2"/>
   <rect x="177" y="113" width="57" height="13" rx="4" fill="#de9a33"/>
   <path d="M184 114V125M188 114V125M226 114V125" stroke="#ffdb8e"/>
  </g>
  <g transform="rotate(-9 205 105)">
   <rect x="176" y="95" width="51" height="16" fill="#267367" stroke="#174d42" stroke-width="2" rx="4"/>
   <path d="M183 98H225V108H183Q179 103 183 98" fill="#fff4d3"/>
   <path d="M205 101H212V117L208.5 114L205 117" fill="#bd4d36"/>
  </g>
  <g fill="#245f54" transform="translate(30 92)">
   <circle id="tale-light" cx="2" cy="16" r="42" fill="url(#tale-halo)"/>
   <path d="M-8 1V-6A9 9 0 0110-6V1" stroke="#204e44" stroke-width="4" fill="none"/>
   <rect x="-13" y="4" width="28" height="39" rx="5" fill="#fff8c8" stroke="#164d47" stroke-width="4"/>
   <path d="M-17 6L-10-4H12L19 6Z" stroke="#164d47" stroke-width="2"/>
   <rect x="-17" y="40" width="36" height="9" rx="3" stroke="#164d47" stroke-width="2"/>
   <g id="tale-flame"><path d="M1 8C19 29 7 36 1 36S-16 29 1 8" fill="#e58c1b"/><path d="M1 22C9 32 5 35 1 35S-7 32 1 22" fill="#fff3b2"/></g>
  </g>

<path d="M62 119Q54 93 81 85H157Q186 86 177 121" fill="#92502e" stroke="#693825" stroke-width="2.2"/>
<g id="tale-owl">
 <g class="tale-reader">
   <path d="M63 136Q61 69 121 72Q174 71 177 137" fill="url(#tale-coat)" stroke="#693a27" stroke-width="2.5"/>
   <path d="M74 95Q116 119 162 94L170 135H71Z" fill="#33776e"/>
   <g id="tale-head">
    <path d="M64 38Q60 26 62 10Q76 11 87 20Q119 4 150 20Q161 12 177 10Q179 25 174 39C197 81 167 110 119 109C71 110 43 79 64 38Z" fill="url(#tale-coat)" stroke="#683f2b" stroke-width="3"/>
    <path d="M66 17L79 23L69 32ZM172 17L159 23L169 32Z" fill="#e9a269"/>
    <path d="M104 20l6 6 3-8m25 2-5 6-5-8m-12-3 4 6 4-6" stroke="#d79658" stroke-width="2.5"/>
    <path d="M119 46C105 17 64 28 62 61C60 92 99 104 119 105C141 104 179 92 176 61C175 30 134 17 119 46Z" fill="#ffebbd"/>
    <path d="M62 51L71 55M176 51L167 55M113 59Q119 54 125 59" fill="none" stroke="#1b5048" stroke-width="4"/>
    <use href="#tale-eye" x="90" y="60"/><use href="#tale-eye" x="148" y="60"/>
    <ellipse id="tale-mouth" cx="119" cy="81" rx="4.6" ry="6.8" fill="#78331d" opacity="0"/><path d="M110 76Q119 67 128 76L119 86Z" fill="#f4ad34" stroke="#a96024" stroke-width="1.7"/>
    <path d="M113 76Q119 73 125 76" fill="none" stroke="#ffe093" stroke-width="2.3"/>
    <g fill="#ee9d76"><ellipse cx="81" cy="85" rx="8" ry="3.5"/><ellipse cx="157" cy="85" rx="8" ry="3.5"/></g>
   </g>
   <path d="M117 109Q99 95 101 115Q103 123 118 114Q139 124 138 112Q140 97 120 109Z" fill="#bc6540" stroke="#863c28" stroke-width="2"/>
   <circle cx="119" cy="111" r="5" fill="#eba842"/>
  </g>

</g>
<g id="tale-pages">
   <path d="M63 112L118 125L176 112L172 143L123 150Q119 154 115 150L64 143Z" fill="#246f61" stroke="#164f45" stroke-width="2.8"/>
   <path d="M68 110Q98 106 119 123Q139 106 170 110L168 139Q135 138 119 148Q100 138 70 139Z" fill="#efd39c" stroke="#bc8952" stroke-width="2"/>
   <path d="M70 104Q95 102 119 121Q140 101 168 104L166 134Q136 132 119 145Q102 132 72 134Z" fill="url(#tale-page)" stroke="#bb885a" stroke-width="1.9"/>
   <path d="M119 121V145" stroke="#c9975a" stroke-width="1.7"/>
   <path d="M82 114Q95 113 109 122M84 120Q96 121 107 127M130 121Q143 113 157 113M131 127Q144 120 154 120" stroke="#d6b475" stroke-width="2.3" fill="none" stroke-linecap="round"/>
   </g>
<path id="tale-ink" d="M83 120Q95 119 107 127" pathLength="1" stroke="#fcb632" stroke-width="3.4"/>
<path id="tale-leaf" fill="#fff8d9" stroke="#bb885a" stroke-width="1.8"/>
<g id="tale-lens">
 <g id="tale-handle" transform="rotate(-24)">
  <path d="M0 23V62" stroke="#553628" stroke-width="12"/>
  <path d="M0 23V62" stroke="#b86237" stroke-width="8"/>
  <path d="M0 24V30M0 59V63" stroke="#edba56" stroke-width="10"/>
 </g>
 <circle r="24" fill="#c8e9dd" stroke="#593722" stroke-width="5"/>
 <g clip-path="url(#loupeclip)">
  <rect x="-23" y="-23" width="46" height="46" fill="#427362"/>
  <g id="tale-focus"><use href="#tale-owl"/><use href="#tale-pages"/></g>
  <circle r="22" fill="#c3fbff" opacity=".1"/>
 </g>
 <circle r="23.5" stroke="url(#brass)" stroke-width="3.6"/>
 <path d="M-17-6Q-14-14-6-17M-18-2V-1" stroke="#fffde0" stroke-width="2.9" opacity=".87"/>
</g>
<g fill="#a76637" stroke="#693c27" stroke-width="2.3">
   <path id="tale-left" d="M65 95Q50 108 58 132Q60 139 67 134Q72 138 77 131Q84 136 87 128Q88 115 65 95Z"/>
   <g id="tale-right"><path d="M171 94Q190 110 179 131Q176 138 171 134Q165 139 161 132Q151 135 152 125Q154 113 171 94Z"/>
    <path d="M162 119l-2 7m9-5-1 6" stroke="#d49459" stroke-width="3" stroke-linecap="round"/></g>
   <path d="M67 119l2 6m5-7 3 6" stroke="#d49459" stroke-width="3" stroke-linecap="round"/>
  </g>
<g id="tale-grip">
 <path d="M0-11V5" stroke="#6e3c21" stroke-width="11"/>
 <path d="M0-11V5" stroke="#c17036" stroke-width="7"/>
 <path d="M-9-4Q-4-8 3-5Q8-2 4 1Q7 6-2 7Q-6 7-9 4" stroke="#713d26" fill="#ac6938" stroke-width="1.8"/>
 <path d="M3 1H-3" stroke="#d4965d" stroke-width="2"/>
</g>
<g stroke-width="2.8" stroke="#ffedb2" id="tale-startled"><path d="M43 48L35 42M45 40L41 32M41 56L32 55"/></g>
<g id="tale-question" stroke="#673f25" stroke-width="2">
 <path d="M-3 12Q-4 5 3 0C15-9-8-13-7-3L-15-4C-16-24 21-22 14-3Q13 0 8 5Q4 8 4 12Z" fill="#ffda73"/>
 <circle cx=".4" cy="19" r="4.5" fill="#ffda73"/>
</g>
<g id="tale-puff" fill="#fffbee" opacity="0"><path d="M-8-8C-27-4-34-25-17-28C-16-46 9-42 9-27C27-34 37-10 16-4Q12 5 5 0Q-7 7-8-8Z"/><circle cx="33" cy="-23" r="4"/><circle cx="-29" cy="3" r="5"/></g>
<g id="tale-trail" fill="#ffe488"><use href="#glint"/><circle r="1.5"/><circle r="1.5"/><use href="#glint"/><circle r="1.5"/><circle r="1.5"/><use href="#glint"/><circle r="1.5"/><circle r="1.5"/><use href="#glint"/></g>
<g id="tale-front"><g id="tale-star"><use href="#star-pin"/></g></g>
<g id="tale-joy"><use href="#glint"/><use href="#glint"/><use href="#glint"/><use href="#glint"/><use href="#glint"/><use href="#glint"/><use href="#glint"/><use href="#glint"/><use href="#glint"/><use href="#glint"/><use href="#glint"/><use href="#glint"/></g>
</svg>`;

export {storybook,animateStudy,studyArt};
