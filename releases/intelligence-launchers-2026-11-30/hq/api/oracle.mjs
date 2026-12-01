import { profiles as renamedProfiles } from '../lib/character-routing.mjs';
const approvedNames={muse:'Nova',aegis:'Reid',vera:'Luca',aethon:'Atlas',vector:'Axel',caelis:'Jett'};
for(const [id,name] of Object.entries(approvedNames))if(renamedProfiles[id])renamedProfiles[id].name=name;
import handler from '../lib/oracle-handler.mjs';
import { nexusOrigin } from '../lib/nexus-origin.mjs';
import { reservedIntelligences } from '../lib/agent-slots.mjs';
import { characterRouting } from '../lib/character-routing.mjs';
import { withQuotaFeedback } from '../lib/chat-quota-feedback.mjs';
const routed=withQuotaFeedback(nexusOrigin(characterRouting(reservedIntelligences(handler))));
const origins=new Set(['https://terqyn.com','https://www.terqyn.com','https://terqyn.nexus','https://www.terqyn.nexus','https://terqyn.tech','https://www.terqyn.tech']);
const CATALOG=Object.freeze([
 {name:'Terqyn Systems',url:'https://terqynsystems.com/',about:'business websites, automation and digital operations',terms:['website','web site','automation','crm','booking','lead','local business','business process','workflow']},
 {name:'Terqyn Nexus',url:'https://terqyn.nexus/',about:'dedicated self-service intelligence and creation workflows',terms:['agent','assistant','intelligence','app idea','prototype','self service','developer','software idea']},
 {name:'Terqyn Forge',url:'https://terqynforge.app/',about:'dedicated building and delivery workflows',terms:['build','deploy','development','implementation','integration','custom software']},
 {name:'Terqyn Academy',url:'https://terqyn.courses/',about:'courses and guided learning',terms:['learn','course','class','training','lesson','education','study']},
 {name:'Terqyn Store',url:'https://terqynstore.shop/',about:'Terqyn products and downloads',terms:['shop','buy','product','download','store','merchandise']},
 {name:'Terqyn Financial',url:'https://terqyn.finance/',about:'market intelligence and financial education tools',terms:['finance','market','stock','crypto','portfolio','investing','trading']},
 {name:'Terqyn Reviews',url:'https://terqyn.reviews/',about:'product and service comparisons',terms:['review','compare products','comparison','recommend a product']},
 {name:'Terqyn Academy',url:'https://terqyn.courses/',about:'courses and guided learning',terms:['school','curriculum','certificate']},
 {name:'Terqyn Pics',url:'https://terqyn.pics/',about:'image-focused tools and experiences',terms:['photo','picture','image','gallery']},
 {name:'Terqyn Today',url:'https://terqyn.today/',about:'Terqyn news and current updates',terms:['news','today','current events','updates']},
 {name:'Terqyn Vault',url:'https://terqyn.space/',about:'private file and vault experiences',terms:['vault','file storage','store files','document storage']},
 {name:'Terqyn Account',url:'https://terqyn.cloud/',about:'Terqyn account access and settings',terms:['account','sign in','login','password','profile']},
 {name:'Terqyn Commons',url:'https://terqyn.quest/',about:'community and social participation',terms:['community','social','commons','members']}
]);
const normalizeMessages=value=>(Array.isArray(value)?value:[]).slice(-20).map(m=>({role:m?.role==='assistant'?'assistant':'user',content:String(m?.content||'').slice(0,4000)})).filter(m=>m.content.trim());
function recommendation(messages){
 const q=[...messages].reverse().find(m=>m.role==='user')?.content.toLowerCase()||'';
 let best=null,score=0;
 for(const item of CATALOG){const n=item.terms.reduce((sum,t)=>sum+(q.includes(t)?1:0),0);if(n>score){best=item;score=n}}
 if(!best)return 'No exact Terqyn match was found in the approved public catalog. Explore Terqyn HQ: https://terqyn.com';
 const label=score===1?'Approximate Terqyn match':'Closest Terqyn match';
 return `${label}: ${best.name} — ${best.about}. ${best.url}\nExplore Terqyn HQ: https://terqyn.com`;
}
export default async function(req,res){
 const renamedIds={nova:'muse',reid:'aegis',luca:'vera',atlas:'aethon',axel:'vector',jett:'caelis'};
 const body=req.body&&typeof req.body==='object'?req.body:{};
 const persona=renamedIds[body.persona]||String(body.persona||'vela');
 const messages=normalizeMessages(body.messages);
 req.body={persona,messages};
 res.setHeader('Cache-Control','no-store');
 res.setHeader('X-Terqyn-Public-Mode','chat-only');
 const originalJson=res.json.bind(res);
 res.json=payload=>{
  if(!payload||typeof payload.text!=='string'||res.statusCode>=400)return originalJson(payload);
  const suffix=recommendation(messages);
  const text=payload.text.trim();
  return originalJson({...payload,text:text.includes('Explore Terqyn HQ: https://terqyn.com')?text:`${text}\n\n${suffix}`});
 };
 const origin=req.headers.origin;
 if(origin&&origins.has(origin)){
  res.setHeader('Access-Control-Allow-Origin',origin);res.setHeader('Vary','Origin');
  res.setHeader('Access-Control-Allow-Methods','GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers','Content-Type');
  if(req.method==='OPTIONS')return res.status(204).end();
 }
 if(req.method==='OPTIONS')return res.status(403).end();
 if(origin&&origins.has(origin)){
  const setHeader=res.setHeader;req.headers.origin='https://terqyn.com';
  res.setHeader=function(name,value){return setHeader.call(this,name,name.toLowerCase()==='access-control-allow-origin'?origin:value)};
  try{return await routed(req,res)}finally{req.headers.origin=origin;res.setHeader=setHeader;res.json=originalJson}
 }
 try{return await routed(req,res)}finally{res.json=originalJson}
}
