import React, {useEffect, useRef, useState} from "react";
import {Camera, Check, ImagePlus, Trash2, UserRound, X} from "lucide-react";

const digits = s => s.replace(/\D/g,"");
const phone = value => {
  const n=digits(value).slice(0,11);
  if(n.length<3)return n;
  return "("+n.slice(0,2)+") "+n.slice(2).replace(/^(\d{4,5})(\d{4})$/,"$1-$2");
};
const cpf = value => digits(value).slice(0,11)
  .replace(/^(\d{3})(\d)/,"$1.$2").replace(/(\.\d{3})(\d)/,"$1.$2").replace(/(\.\d{3})(\d{1,2})$/,"$1-$2");
const zip = value => digits(value).slice(0,8).replace(/^(\d{5})(\d)/,"$1-$2");
export const ufs="AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split(" ");

function validCPF(value){
  const n=digits(value);
  if(n.length!==11 || /^(.)\1+$/.test(n))return false;
  return [9,10].every(k=>{
    const sum=[...n.slice(0,k)].reduce((a,d,i)=>a+Number(d)*(k+1-i),0);
    return (sum*10%11)%10===Number(n[k]);
  });
}

function portrait(source,w,h){
  const canvas=document.createElement("canvas");
  canvas.width=canvas.height=512;
  const side=Math.min(w,h);
  canvas.getContext("2d").drawImage(source,(w-side)/2,(h-side)/2,side,side,0,0,512,512);
  return canvas.toDataURL("image/jpeg",.87);
}

function Photo({photo,change}){
  const video=useRef(null), stream=useRef(null), request=useRef(0);
  const [mode,setMode]=useState("idle");
  const [error,setError]=useState("");
  function stop(){
    request.current++;
    stream.current?.getTracks().forEach(track=>track.stop());
    stream.current=null;
    if(video.current)video.current.srcObject=null;
  }
  function cancel(){stop();setMode("idle")}
  useEffect(()=>{
    const hide=()=>{if(document.hidden)cancel()};
    document.addEventListener("visibilitychange",hide);
    return ()=>{document.removeEventListener("visibilitychange",hide);stop()};
  },[]);
  async function start(){
    const id=++request.current;
    setError("");setMode("starting");
    try{
      const source=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"user"}},audio:false});
      if(id!==request.current){source.getTracks().forEach(t=>t.stop());return}
      stream.current=source;
      source.getVideoTracks()[0].onended=()=>{if(request.current===id)cancel()};
      video.current.srcObject=source;
      await video.current.play();
      if(request.current===id)setMode("live");
    }catch{
      if(request.current!==id)return;
      cancel();setError("Câmera indisponível. Confira a permissão do navegador ou escolha uma foto.");
    }
  }
  function capture(){
    const v=video.current;
    if(!v.videoWidth)return;
    change(portrait(v,v.videoWidth,v.videoHeight));cancel();
  }
  async function upload(e){
    const file=e.target.files[0];e.target.value="";
    if(!file)return;
    const id=++request.current;
    setError("");
    if(!["image/png","image/jpeg","image/webp"].includes(file.type)||file.size>10*1024*1024){
      setError("Escolha uma imagem JPG, PNG ou WebP de até 10 MB.");return;
    }
    try{
      const bitmap=await createImageBitmap(file);
      if(id===request.current)change(portrait(bitmap,bitmap.width,bitmap.height));
      bitmap.close();
    }catch{setError("Não foi possível abrir a foto. Escolha outra imagem.")}
  }
  return <section className="portrait">
    <video ref={video} playsInline autoPlay muted hidden={mode==="idle"} aria-label="Prévia da câmera"/>
    {mode==="idle"&&(photo?<img src={photo} alt="Foto do paciente"/>:<div className="silhouette"><UserRound size={32}/></div>)}
    <div><strong>Foto do paciente</strong>
      <div className="photo-tools">
        {mode==="idle"?<>
          <button type="button" onClick={start}><Camera size={16}/>{photo?"Refazer foto":"Usar câmera"}</button>
          <label><ImagePlus size={16}/>Escolher foto<input type="file" accept="image/jpeg,image/png,image/webp" onChange={upload}/></label>
          {photo&&<button type="button" aria-label="Remover foto" onClick={()=>{cancel();change("")}}><Trash2 size={16}/></button>}
        </>:<>
          <button type="button" disabled={mode!=="live"} onClick={capture}><Camera size={16}/>{mode==="live"?"Tirar foto":"Abrindo…"}</button>
          <button type="button" onClick={cancel}>Fechar câmera</button>
        </>}
      </div>
      {error&&<small role="alert">{error}</small>}
    </div>
  </section>;
}

export function Avatar({person}){
  return person.photo?<img className="patient-avatar" src={person.photo} alt=""/>:
    <span className={"patient-avatar "+person.tone}>{person.initials}</span>;
}

export default function PatientFile({person,people,close,save}){
  const dialog=useRef(null);
  const [data,set]=useState(person||{});
  const [error,warn]=useState("");
  useEffect(()=>{
    const el=dialog.current;
    el.showModal();
    return ()=>el.close();
  },[]);
  function update(k,v){set(old=>({...old,[k]:v}));warn("")}
  function field(k,title,props={},mask=v=>v){
    return <label>{title}{props.required?" *":""}
      <input name={k} maxLength={120} {...props} value={data[k]||""} onChange={e=>update(k,mask(e.target.value))}/>
    </label>
  }
  const tel={type:"tel",placeholder:"(00) 00000-0000"};
  const now=new Date();
  const cutoff=new Date(now.getFullYear()-18,now.getMonth(),now.getDate()).toLocaleDateString("sv-SE");
  const minor=!!data.birth&&data.birth>cutoff;
  function submit(e){
    e.preventDefault();
    const name=data.name.trim().replace(/\s+/g," ");
    if(!name)return warn("Informe o nome do paciente.");
    for(const number of [data.phone,data.secondPhone,data.emergencyPhone,data.guardianPhone]){
      if(number&&!/^[1-9]\d{9,10}$/.test(digits(number)))return warn("Confira os telefones. Inclua o DDD e 8 ou 9 dígitos.");
    }
    if(!validCPF(data.cpf))return warn("CPF inválido. Confira os 11 dígitos.");
    if(people.some(p=>p.id!==person?.id&&p.cpf===data.cpf))return warn("Este CPF já está cadastrado.");
    if(digits(data.zip).length!==8)return warn("O CEP precisa ter 8 dígitos.");
    if(["street","number","district","city"].some(k=>!data[k]?.trim()))return warn("Complete o endereço. Para imóvel sem número, informe S/N.");
    if(minor&&!data.guardian?.trim())return warn("Informe o responsável pelo menor.");
    const initials=name.split(" ").map(w=>w[0]).filter((_,i,a)=>i===0||i===a.length-1).join("").toUpperCase();
    if(data.channel==="E-mail"&&!data.email)return warn("Informe o e-mail para usar esse canal.");
    save({...data,name,initials,email:data.email?.trim()||"",...(!minor?{guardian:"",guardianPhone:"",relation:""}:{})});
  }
  return <dialog className="patient-file" ref={dialog} onCancel={close} aria-labelledby="file-title">
    <form onSubmit={submit} autoComplete="off">
      <header><div><h2 id="file-title">{person?"Editar paciente":"Novo paciente"}</h2>
        <p>Atendimento particular. Use dados fictícios. Foto e cadastro são apagados ao recarregar ou fechar a aba.</p></div>
        <button className="icon-button" type="button" aria-label="Fechar cadastro" onClick={close}><X size={20}/></button>
      </header>
      <div className="file-scroll">
        <Photo photo={data.photo} change={v=>update("photo",v)}/>
        <fieldset><legend>Identificação</legend>
          {field("name","Nome completo",{required:true,className:"wide"})}
          {field("birth","Nascimento",{type:"date",required:true,max:now.toLocaleDateString("sv-SE"),min:"1900-01-01"})}
          {field("cpf","CPF",{required:true,inputMode:"numeric",placeholder:"000.000.000-00"},cpf)}
          {field("preferred","Nome social ou preferido")}
          {field("document","RG ou outro documento")}
        </fieldset>
        <fieldset><legend>Contato</legend>
          {field("phone","Telefone / WhatsApp",{...tel,required:true},phone)}
          {field("email","E-mail",{type:"email",placeholder:"nome@exemplo.com"})}
          {field("secondPhone","Outro telefone",tel,phone)}
          <label>Contato preferido<select value={data.channel||""} onChange={e=>update("channel",e.target.value)}>
            <option value="">Sem preferência</option><option>WhatsApp</option><option>Ligação</option><option>E-mail</option>
          </select></label>
        </fieldset>
        {minor&&<fieldset><legend>Responsável legal</legend>
          {field("guardian","Nome do responsável",{required:true})}
          {field("guardianPhone","Telefone do responsável",{...tel,required:true},phone)}
          {field("relation","Parentesco ou vínculo")}
        </fieldset>}
        <fieldset><legend>Endereço</legend>
          {field("zip","CEP",{required:true,inputMode:"numeric",placeholder:"00000-000"},zip)}
          {field("street","Rua ou avenida",{required:true})}{field("number","Número",{required:true})}{field("extra","Complemento")}
          {field("district","Bairro",{required:true})}{field("city","Cidade",{required:true})}
          <label>Estado *<select required name="uf" value={data.uf||""} onChange={e=>update("uf",e.target.value)}>
            <option value="">UF</option>{ufs.map(uf=><option key={uf}>{uf}</option>)}
          </select></label>
        </fieldset>
        <details><summary>Contato de emergência</summary><fieldset>
          {field("emergency","Contato de emergência")}{field("emergencyPhone","Telefone de emergência",tel,phone)}
        </fieldset></details>
      </div>
      <footer>{error?<span role="alert">{error}</span>:<small>* Obrigatório</small>}
        <button type="button" className="outline-button" onClick={close}>Cancelar</button>
        <button className="primary-button"><Check size={16}/>{person?"Salvar alterações":"Salvar paciente"}</button>
      </footer>
    </form>
  </dialog>;
}
