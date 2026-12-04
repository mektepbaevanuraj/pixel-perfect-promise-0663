import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
export type Language = 'kk' | 'ru' | 'en';
const AppContext = createContext<{ language:Language; setLanguage:(l:Language)=>void; tr:(kk:string,ru:string,en:string)=>string; user:User|null; demo:boolean; setDemo:(d:boolean)=>void }>({language:'kk',setLanguage:()=>{},tr:(kk)=>kk,user:null,demo:false,setDemo:()=>{}});
export function EcosyrProvider({children}:{children:ReactNode}) {
 const [language,setLanguage]=useState<Language>('kk'); const [user,setUser]=useState<User|null>(null); const [demo,setDemoState]=useState(false);
 useEffect(()=>{ const saved=localStorage.getItem('ecosyr-language'); if(saved==='kk'||saved==='ru'||saved==='en'){setLanguage(saved);document.documentElement.lang=saved;} setDemoState(localStorage.getItem('ecosyr-demo')==='1'); supabase.auth.getUser().then(({data})=>setUser(data.user)); const {data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{ if(event==='SIGNED_IN'||event==='SIGNED_OUT'||event==='USER_UPDATED'||event==='INITIAL_SESSION') setUser(session?.user??null); }); return ()=>subscription.unsubscribe(); },[]);
 function change(l:Language){setLanguage(l);localStorage.setItem('ecosyr-language',l);document.documentElement.lang=l;}
 function setDemo(d:boolean){setDemoState(d);localStorage.setItem('ecosyr-demo',d?'1':'0');}
 return <AppContext.Provider value={{language,setLanguage:change,tr:(kk,ru,en)=>language==='kk'?kk:language==='ru'?ru:en,user,demo,setDemo}}>{children}</AppContext.Provider>;
}
export const useEcosyr=()=>useContext(AppContext);
export function pageHead(title:string,description:string){return {meta:[{title:`${title} | ECOSYR AI`},{name:'description',content:description},{property:'og:title',content:`${title} | ECOSYR AI`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]};}
