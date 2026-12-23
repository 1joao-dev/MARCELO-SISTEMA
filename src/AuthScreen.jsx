import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, ArrowRight, AlertCircle, LoaderCircle } from "lucide-react";
import { supabase, isSupabaseConfigured } from "./lib/supabase";

export default function AuthScreen() {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [showPassword,setShowPassword]=useState(false);
  const [loading,setLoading]=useState(false);
  const [message,setMessage]=useState("");
  const [isError,setIsError]=useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    if(!isSupabaseConfigured){setIsError(true);setMessage("A autenticação ainda não foi configurada. Adicione as variáveis do Supabase conforme o arquivo .env.example.");return;}
    setLoading(true);
    const {error}=await supabase.auth.signInWithPassword({email:email.trim(),password});
    setLoading(false);
    if(error){setIsError(true);setMessage(error.message==="Invalid login credentials"?"E-mail ou senha incorretos.":error.message);return;}
  }

  async function handleRecovery() {
    setMessage("");
    if(!email.trim()){setIsError(true);setMessage("Informe seu e-mail para receber o link de recuperação.");return;}
    if(!isSupabaseConfigured){setIsError(true);setMessage("Configure o Supabase antes de solicitar a recuperação de senha.");return;}
    setLoading(true);
    const {error}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:window.location.origin});
    setLoading(false);
    setIsError(Boolean(error));
    setMessage(error?"Não foi possível enviar o link. Confira o e-mail e tente novamente.":"Se o e-mail estiver cadastrado, você receberá um link para redefinir sua senha.");
  }

  return <main className="auth-screen">
    <div className="auth-glow auth-glow-one"/><div className="auth-glow auth-glow-two"/>
    <motion.section className="auth-card" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.45}}>
      <div className="auth-brand"><div className="brand-mark auth-brand-mark"><span>MF</span><i/></div><div className="brand-copy"><strong>MARCELO FIGUEIREDO</strong><small>ODONTOLOGIA</small></div></div>
      <div className="auth-divider"/>
      <div className="auth-heading"><span className="auth-kicker"><ShieldCheck size={13}/> ACESSO SEGURO</span><h1>Bem-vindo de volta.</h1><p>Entre com suas credenciais para acessar o painel do consultório.</p></div>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label className="auth-field"><span>E-MAIL</span><div className="auth-input-wrap"><Mail size={17}/><input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="seuemail@exemplo.com"/></div></label>
        <label className="auth-field"><span>SENHA</span><div className="auth-input-wrap"><LockKeyhole size={17}/><input type={showPassword?"text":"password"} autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Digite sua senha"/><button type="button" className="auth-eye" onClick={()=>setShowPassword(!showPassword)} aria-label={showPassword?"Ocultar senha":"Mostrar senha"}>{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></label>
        <button type="button" className="auth-recovery" onClick={handleRecovery} disabled={loading}>Esqueceu sua senha?</button>
        {message&&<div className={`auth-message ${isError?"auth-message-error":"auth-message-success"}`}><AlertCircle size={15}/><span>{message}</span></div>}
        <button className="auth-submit" type="submit" disabled={loading}>{loading?<><LoaderCircle className="auth-spinner" size={17}/> Aguarde...</>:<>Entrar no sistema <ArrowRight size={17}/></>}</button>
      </form>
      {!isSupabaseConfigured&&<div className="auth-setup-note"><AlertCircle size={15}/><span>Configuração necessária: o projeto Supabase e as variáveis de ambiente ainda precisam ser conectados.</span></div>}
      <div className="auth-footer"><LockKeyhole size={12}/> Ambiente protegido · Acesso restrito à equipe</div>
    </motion.section>
    <div className="auth-bottom">© {new Date().getFullYear()} Marcelo Figueiredo Odontologia</div>
  </main>;
}
