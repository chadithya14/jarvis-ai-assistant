const express=require('express');const path=require('path');
const app=express();app.use(express.json({limit:'1mb'}));app.use(express.static(__dirname));
const PORT=process.env.PORT||3000;
app.post('/api/chat',async(req,res)=>{try{
 const {message,language='te-IN'}=req.body||{};if(!message||typeof message!=='string')return res.status(400).json({error:'Message is required'});
 const key=process.env.OPENAI_API_KEY;if(!key)return res.status(503).json({error:'OPENAI_API_KEY is not configured on the server'});
 const lang=language==='te-IN'?'Telugu':'English';
 const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.OPENAI_MODEL||'gpt-4.1-mini',input:[{role:'system',content:`You are JARVIS, a helpful personal assistant. Address the user as Boss. Respond in ${lang}. For current facts, be clear about uncertainty. Do not claim to have performed device actions. Keep answers concise.`},{role:'user',content:message}]})});
 const data=await response.json();if(!response.ok)return res.status(response.status).json({error:data.error?.message||'AI request failed'});
 const answer=(data.output||[]).flatMap(x=>x.content||[]).filter(x=>x.type==='output_text').map(x=>x.text).join('\n')||'I could not generate an answer.';
 res.json({answer,sources:[]});
 }catch(e){console.error(e);res.status(500).json({error:'Server error'})}});
app.listen(PORT,()=>console.log(`JARVIS running at http://localhost:${PORT}`));