// Lo que comparten la página y el panel del dueño.
// Supabase > Project Settings > API Keys. Va la clave "publishable" (sb_publishable_...), que es pública: lo que protege los datos son los permisos de supabase.sql.
// NUNCA poner acá la clave "secret" ni "service_role".
const SUPA_URL='https://frylgugtrorkpxylagva.supabase.co',SUPA_CLAVE='sb_publishable_nl87dZGBS84o9IDqGm0V7A_usgkCXNP';
const ALAN='59167985936';
const INICIAL={
 productos:[
  {"nombre": "Aftershave Cologne L3VEL3", "detalle": "400 ml. Vibrant o Fresh", "precio": 125, "foto": "assets/productos/aftershave-l3vel3.jpg", "visible": true},
  {"nombre": "Ceras Lorenti", "detalle": "Matte, Spider o Gel Wax", "precio": 85, "foto": "assets/productos/ceras-lorenti.jpg", "visible": true},
  {"nombre": "Ceras RedOne", "detalle": "Roja, azul o verde mate", "precio": 95, "foto": "assets/productos/ceras-redone.jpg", "visible": true},
  {"nombre": "Ceras L3VEL3", "detalle": "Pomade, Brilliant, Spider, Forming o Paste", "precio": 140, "foto": "assets/productos/ceras-l3vel3.jpg", "visible": true},
  {"nombre": "Polvo modelador Big Barber", "detalle": "15 g. Efecto seco", "precio": 70, "foto": "assets/productos/polvo-big-barber.jpg", "visible": true}],
 servicios:[
  {"nombre": "Corte clásico", "precio": 50, "minutos": 60},
  {"nombre": "Corte + barba", "precio": 80, "minutos": 80},
  {"nombre": "Fade / degradado", "precio": 50, "minutos": 60},
  {"nombre": "Diseño freestyle", "precio": null, "minutos": 30},
  {"nombre": "Perfilado de barba", "precio": 35, "minutos": 20}],
 equipo:[
  {"nombre": "Alan", "rol": "Dueño y barbero", "especialidad": "Fades, texturas y diseños", "experiencia": "", "instagram": "@alanxcutz_", "whatsapp": "", "foto": "assets/alan.jpg"}]};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const bs=p=>p==null?'—':'Bs '+p;
const wa=(texto,numero)=>{const n=String(numero||'').replace(/\D/g,'');return`https://wa.me/${n?(n.length==8?'591'+n:n):ALAN}?text=${encodeURIComponent(texto)}`};
const dura=m=>[m>=60&&Math.floor(m/60)+' h',m%60&&m%60+' min'].filter(Boolean).join(' ');
const hoy=()=>{const f=new Date();return new Date(f-f.getTimezoneOffset()*6e4).toISOString()}; // en hora local
const enMin=h=>h.slice(0,2)*60+ +h.slice(3,5),enHora=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const deInicio=()=>Object.fromEntries(Object.entries(INICIAL).map(([k,v])=>[k,v.map((x,i)=>({id:i+1,...x}))]));
async function cargar(){
 const t=Object.keys(INICIAL);
 return Object.fromEntries(await Promise.all(t.map(async k=>{const r=await fetch(`${SUPA_URL}/rest/v1/${k}?select=*&order=id`,{headers:{apikey:SUPA_CLAVE}});if(!r.ok)throw r.status;return[k,await r.json()]})))}
