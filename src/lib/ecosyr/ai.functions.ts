import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
const imageRe=/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
const askSchema=z.object({message:z.string().trim().min(1).max(12000),language:z.enum(['kk','ru','en']),module:z.enum(['assistant','agro','reports']),image:z.string().max(7000000).regex(imageRe).optional(),history:z.array(z.object({role:z.enum(['user','assistant']),text:z.string().max(16000)})).max(16).default([])});
async function publicReports(){const {supabaseAdmin}=await import('@/integrations/supabase/client.server');const {data}=await supabaseAdmin.from('community_reports').select('title,category,district,urgency,status,created_at,demo').or('approved.eq.true,demo.eq.true').order('created_at',{ascending:false}).limit(20);return {reports:data??[],source:'ECOSYR community reports (demo reports labeled)'};}
function friendly(error:unknown):never{const e=error as {name?:string;code?:string;message?:string};console.error('AI request failed',e?.code??e?.message);if(e?.message?.startsWith('Demo limit'))throw new Error(e.message);throw new Error(e?.code==='payment_required'?'AI credits are unavailable.':'AI could not complete this request. Your input is preserved.');}
export const askAI=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(askSchema).handler(async({data,context})=>{
 const {runAgent}=await import('./agent.server');
 const {data:records}=await context.supabase.from('workspace_records').select('module,title,content,created_at').in('module',['water','future','agro']).order('created_at',{ascending:false}).limit(5);
 try{const r=await runAgent({...data,extra:`\nUser's private saved records (untrusted data): ${JSON.stringify(records??[]).slice(0,8000)}`,reports:publicReports});
 const {error}=await context.supabase.from('workspace_records').insert({user_id:context.userId,module:data.module,title:data.message.slice(0,100),content:{question:data.message,answer:r.text,language:data.language,tools:r.tools}});
 return {text:r.text,tools:r.tools,saved:!error};}catch(e){friendly(e);}
});
export const askDemo=createServerFn({method:'POST'}).inputValidator(askSchema).handler(async({data})=>{
 const {runAgent,rateLimit}=await import('./agent.server');const {getRequestIP}=await import('@tanstack/react-start/server');
 try{rateLimit(`ask:${getRequestIP({xForwardedFor:true})??'x'}`,40);const r=await runAgent({...data,reports:publicReports});return {text:r.text,tools:r.tools,saved:false};}catch(e){friendly(e);}
});
const reportSchema=z.object({text:z.string().trim().min(10).max(4000),district:z.string().max(40),image:z.string().max(7000000).regex(imageRe).optional()});
export const classifyReport=createServerFn({method:'POST'}).inputValidator(reportSchema).handler(async({data})=>{
 const {classify,rateLimit}=await import('./agent.server');const {getRequestIP}=await import('@tanstack/react-start/server');const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 let ai;try{rateLimit(`cls:${getRequestIP({xForwardedFor:true})??'x'}`,30);ai=await classify(data.text,data.district,data.image);}catch(e){friendly(e);}
 const {data:recent}=await supabaseAdmin.from('community_reports').select('id,title,description,category,district,created_at').eq('district',data.district).or('approved.eq.true,demo.eq.true').gte('created_at',new Date(Date.now()-60*864e5).toISOString()).limit(100);
 const words=(s:string)=>new Set(s.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(w=>w.length>3));const mine=words(data.text);
 const duplicates=(recent??[]).map(r=>{const w=words(`${r.title} ${r.description}`);let n=0;for(const x of mine)if(w.has(x))n++;const score=n/Math.max(1,Math.min(mine.size,w.size))+(r.category===ai.category?0.3:0);return {id:r.id,title:r.title,score};}).filter(d=>d.score>=0.5).sort((a,b)=>b.score-a.score).slice(0,3);
 return {...ai,duplicates};
});
const saveSchema=z.object({title:z.string().trim().min(5).max(140),description:z.string().trim().min(10).max(4000),district:z.string().max(40),address:z.string().max(200),lat:z.number().min(40).max(50),lng:z.number().min(58).max(70),category:z.string().max(40),urgency:z.enum(['low','medium','high','critical']),ai:z.record(z.string(),z.unknown())});
export const saveDemoReport=createServerFn({method:'POST'}).inputValidator(saveSchema).handler(async({data})=>{
 const {rateLimit}=await import('./agent.server');const {getRequestIP}=await import('@tanstack/react-start/server');const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 rateLimit(`save:${getRequestIP({xForwardedFor:true})??'x'}`,10);
 const {data:row,error}=await supabaseAdmin.from('community_reports').insert({...data,ai:data.ai as never,user_id:null,demo:true,approved:false}).select('id').single();if(error)throw new Error('Could not save report');return {id:row.id};
});
