'use client';
import {useState} from 'react';
const endpoint=process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
export default function ContactForm(){
  const [status,setStatus]=useState(''),[busy,setBusy]=useState(false);
  async function submit(event){
    event.preventDefault();
    const form=event.currentTarget;
    if(!endpoint||busy)return;
    setBusy(true);setStatus('Enviando…');
    try{
      const response=await fetch(endpoint,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
      if(!response.ok)throw Error('Falha no envio');
      form.reset();setStatus('Mensagem enviada.');
    }catch{setStatus('Não foi possível enviar. Sua mensagem continua no formulário.');}
    finally{setBusy(false);}
  }
  if(!endpoint)return <p role="status">O envio de mensagens ainda não está disponível.</p>;
  return <form className="seo-filters seo-contact" onSubmit={submit}>
    <label>Nome<input name="nome" required maxLength={100} autoComplete="name"/></label>
    <label>E-mail<input type="email" name="email" required maxLength={254} autoComplete="email"/></label>
    <label>Sua mensagem<textarea name="mensagem" required maxLength={3000} rows={6}/></label>
    <button type="submit" className="seo-button" disabled={busy}>{busy?'Enviando…':'Enviar mensagem'}</button>
    <p role="status">{status}</p>
  </form>;
}
