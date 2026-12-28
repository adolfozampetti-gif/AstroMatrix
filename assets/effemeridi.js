/* Astrinrete effemeridi locali.
Metodo documentato, nessuna CDN:
- Sole: algoritmo NOAA/Meeus, longitudine apparente, circa 0,01 gradi 1800-2100.
- Luna: serie ELP-2000/82 troncata Meeus cap.47, 60 termini, circa 10 secondi d'arco.
- Mercurio/Venere/Marte/Terra: elementi kepleriani JPL Standish tabella 1, 1800-2050;
  errori nominali eliocentrici 15/20/40 secondi d'arco, con tempo luce e precessione alla data.
- Nutazione abbreviata Meeus, obliquita vera, tempo siderale apparente per Ascendente.
- Delta T: polinomi NASA/Espenak-Meeus per convertire UTC in TT.
Licenza: implementazione originale Astrinrete; dati/formule da fonti pubbliche citate. */
(function(){
"use strict";
var RAD=Math.PI/180;
function norm360(x){return ((x%360)+360)%360}
function deltaTSecondi(anno){var t,u;
 if(anno<1920){t=anno-1900;return -2.79+1.494119*t-0.0598939*t*t+0.00064459*t*t*t-0.000001811*t*t*t*t}
 if(anno<1941){t=anno-1920;return 21.20+0.84493*t-0.076100*t*t+0.0020936*t*t*t}
 if(anno<1961){t=anno-1950;return 29.07+0.407*t-t*t/233+t*t*t/2547}
 if(anno<1986){t=anno-1975;return 45.45+1.067*t-t*t/260-t*t*t/718}
 if(anno<2005){t=anno-2000;return 63.86+0.3345*t-0.060374*t*t+0.0017275*t*t*t+0.000651814*t*t*t*t+0.00002373599*t*t*t*t*t}
 if(anno<2050){t=anno-2000;return 62.92+0.32217*t+0.005589*t*t}
 if(anno<2150){return -20+32*Math.pow((anno-1820)/100,2)-0.5628*(2150-anno)}
 u=(anno-1820)/100;return -20+32*u*u}
function jdTT(ms){var d=new Date(ms);var anno=d.getUTCFullYear()+(d.getUTCMonth())/12;
 return ms/86400000+2440587.5+deltaTSecondi(anno)/86400}
function nutazione(T){var om=(125.04452-1934.136261*T)*RAD;
 var ls=(280.4665+36000.7698*T)*RAD,lm=(218.3165+481267.8813*T)*RAD;
 var dpsi=(-17.20*Math.sin(om)-1.32*Math.sin(2*ls)-0.23*Math.sin(2*lm)+0.21*Math.sin(2*om))/3600;
 var deps=(9.20*Math.cos(om)+0.57*Math.cos(2*ls)+0.10*Math.cos(2*lm)-0.09*Math.cos(2*om))/3600;
 var eps0=23.439291111-0.013004167*T-0.000000164*T*T+0.000000504*T*T*T;
 return {dpsi:dpsi,eps:eps0+deps}}
function sole(ms){var jd=jdTT(ms),T=(jd-2451545)/36525;
 var L0=280.46646+T*(36000.76983+0.0003032*T);
 var M=(357.52911+T*(35999.05029-0.0001537*T))*RAD;
 var C=(1.914602-T*(0.004817+0.000014*T))*Math.sin(M)+(0.019993-0.000101*T)*Math.sin(2*M)+0.000289*Math.sin(3*M);
 var omega=125.04-1934.136*T;
 return norm360(L0+C-0.00569-0.00478*Math.sin(omega*RAD))}
var TERMINI_LUNA=[[0,0,1,0,6288774],
[2,0,-1,0,1274027],
[2,0,0,0,658314],
[0,0,2,0,213618],
[0,1,0,0,-185116],
[0,0,0,2,-114332],
[2,0,-2,0,58793],
[2,-1,-1,0,57066],
[2,0,1,0,53322],
[2,-1,0,0,45758],
[0,1,-1,0,-40923],
[1,0,0,0,-34720],
[0,1,1,0,-30383],
[2,0,0,-2,15327],
[0,0,1,2,-12528],
[0,0,1,-2,10980],
[4,0,-1,0,10675],
[0,0,3,0,10034],
[4,0,-2,0,8548],
[2,1,-1,0,-7888],
[2,1,0,0,-6766],
[1,0,-1,0,-5163],
[1,1,0,0,4987],
[2,-1,1,0,4036],
[2,0,2,0,3994],
[4,0,0,0,3861],
[2,0,-3,0,3665],
[0,1,-2,0,-2689],
[2,0,-1,2,-2602],
[2,-1,-2,0,2390],
[1,0,1,0,-2348],
[2,-2,0,0,2236],
[0,1,2,0,-2120],
[0,2,0,0,-2069],
[2,-2,-1,0,2048],
[2,0,1,-2,-1773],
[2,0,0,2,-1595],
[4,-1,-1,0,1215],
[0,0,2,2,-1110],
[3,0,-1,0,-892],
[2,1,1,0,-810],
[4,-1,-2,0,759],
[0,2,-1,0,-713],
[2,2,-1,0,-700],
[2,1,-2,0,691],
[2,-1,0,-2,596],
[4,0,1,0,549],
[0,0,4,0,537],
[4,-1,0,0,520],
[1,0,-2,0,-487],
[2,1,0,-2,-399],
[0,0,2,-2,-381],
[1,1,1,0,351],
[3,0,-2,0,-340],
[4,0,-3,0,330],
[2,-1,2,0,327],
[0,2,1,0,-323],
[1,1,-1,0,299],
[2,0,3,0,294]];
function luna(ms){var jd=jdTT(ms),T=(jd-2451545)/36525;
 var Lp=218.3164477+481267.88123421*T-0.0015786*T*T+T*T*T/538841-T*T*T*T/65194000;
 var D=(297.8501921+445267.1114034*T-0.0018819*T*T+T*T*T/545868-T*T*T*T/113065000)*RAD;
 var M=(357.5291092+35999.0502909*T-0.0001536*T*T+T*T*T/24490000)*RAD;
 var Mp=(134.9633964+477198.8675055*T+0.0087414*T*T+T*T*T/69699.9+T*T*T*T/14712000)*RAD;
 var F=(93.2720950+483202.0175233*T-0.0036539*T*T-T*T*T/3526000+T*T*T*T/863310000)*RAD;
 var E=1-0.002516*T-0.0000074*T*T,sum=0,i,t,c;
 for(i=0;i<TERMINI_LUNA.length;i++){t=TERMINI_LUNA[i];c=t[4];
  if(Math.abs(t[1])===1)c*=E;else if(Math.abs(t[1])===2)c*=E*E;
  sum+=c*Math.sin(t[0]*D+t[1]*M+t[2]*Mp+t[3]*F)}
 sum+=3958*Math.sin((119.75+131.849*T)*RAD)+1962*Math.sin(Lp*RAD-F)+318*Math.sin((53.09+479264.290*T)*RAD);
 return norm360(Lp+sum/1000000+nutazione(T).dpsi)}
var ELEMENTI={
 Mercurio:[[0.38709927,0.00000037],[0.20563593,0.00001906],[7.00497902,-0.00594749],[252.25032350,149472.67411175],[77.45779628,0.16047689],[48.33076593,-0.12534081]],
 Venere:[[0.72333566,0.00000390],[0.00677672,-0.00004107],[3.39467605,-0.00078890],[181.97909950,58517.81538729],[131.60246718,0.00268329],[76.67984255,-0.27769418]],
 Terra:[[1.00000261,0.00000562],[0.01671123,-0.00004392],[-0.00001531,-0.01294668],[100.46457166,35999.37244981],[102.93768193,0.32327364],[0,0]],
 Marte:[[1.52371034,0.00001847],[0.09339410,0.00007882],[1.84969142,-0.00813131],[4.55343205,19140.30268499],[336.05637041,0.44441088],[49.55953891,-0.29257343]]};
function posizione(nome,ms){var jd=jdTT(ms),T=(jd-2451545)/36525,el=ELEMENTI[nome];
 var a=el[0][0]+el[0][1]*T,e=el[1][0]+el[1][1]*T,I=(el[2][0]+el[2][1]*T)*RAD;
 var L=norm360(el[3][0]+el[3][1]*T),w=el[4][0]+el[4][1]*T,Odeg=el[5][0]+el[5][1]*T,O=Odeg*RAD;
 var M=norm360(L-w)*RAD,E=M+e*Math.sin(M),i;
 for(i=0;i<12;i++)E=E-(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));
 var xp=a*(Math.cos(E)-e),yp=a*Math.sqrt(1-e*e)*Math.sin(E);
 var v=Math.atan2(yp,xp),r=Math.hypot(xp,yp),u=v+(w-Odeg)*RAD;
 return {x:r*(Math.cos(O)*Math.cos(u)-Math.sin(O)*Math.sin(u)*Math.cos(I)),
          y:r*(Math.sin(O)*Math.cos(u)+Math.cos(O)*Math.sin(u)*Math.cos(I)),
          z:r*(Math.sin(u)*Math.sin(I)),r:r}}
function precessione(T){return (5029.0966*T+1.11113*T*T-0.000006*T*T*T)/3600}
function pianeta(nome,ms){var terra=posizione("Terra",ms),p=posizione(nome,ms),i,dist;
 for(i=0;i<3;i++){dist=Math.hypot(p.x-terra.x,p.y-terra.y,p.z-terra.z);
  p=posizione(nome,ms-dist*499.004783836*1000)}
 var T=(jdTT(ms)-2451545)/36525;
 return norm360(Math.atan2(p.y-terra.y,p.x-terra.x)/RAD+precessione(T)+nutazione(T).dpsi)}
function ascendente(ms,lat,lon){var jd=ms/86400000+2440587.5,T=(jdTT(ms)-2451545)/36525;
 var gmst=norm360(280.46061837+360.98564736629*(jd-2451545)+0.000387933*T*T-T*T*T/38710000);
 var n=nutazione(T),gast=gmst+n.dpsi*Math.cos(n.eps*RAD);
 var lst=(gast+lon)*RAD,eps=n.eps*RAD,phi=lat*RAD;
 return norm360(Math.atan2(Math.cos(lst),-(Math.sin(lst)*Math.cos(eps)+Math.tan(phi)*Math.sin(eps)))/RAD)}
function ayanamsaLahiri(ms){var anno=1970+ms/31557600000;return 23.853055+0.013955*(anno-2000)}
window.ASTRINRETE_EFFEMERIDI={sole:sole,luna:luna,pianeta:pianeta,ascendente:ascendente,
 ayanamsaLahiri:ayanamsaLahiri,deltaTSecondi:deltaTSecondi,
 metodo:"NOAA/Meeus Sole; ELP-2000/82 troncata Luna; elementi JPL Standish pianeti; nutazione e tempo siderale apparente"};
})();
