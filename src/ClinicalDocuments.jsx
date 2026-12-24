import React, {useLayoutEffect, useRef, useState} from "react";
import {createPortal} from "react-dom";
import {ClipboardList, FileText, Printer, X} from "lucide-react";
import {ufs} from "./PatientFile";
import "./stationery.css";

function formatDate(key){
  return key?.split("-").reverse().join("/");
}

function Letterhead({person,clinic,doc,rx,blank}){
  const foil=React.useId();
  return <article className="mf-sheet">
    <header>
      <svg viewBox="0 0 700 371" aria-label="MF" width="98" height="52">
        <defs><linearGradient id={foil} x2="1" y2=".45"><stop stopColor="#946125"/><stop offset=".5" stopColor="#d8ae56"/><stop offset="1" stopColor="#89561b"/></linearGradient></defs>
        <path fill={"url(#"+foil+")"} d="M0 0 217 230 413 0H700L648 70H427V141H609L553 211H427V371H350V193L217 341 77 193V300L0 371Z"/>
      </svg>
      <div><small>DR. MARCELO</small><strong>FIGUEIREDO</strong><span>ODONTOLOGIA</span></div>
      <aside>{clinic.name}<br/>CRO/{clinic.uf||"___"} {clinic.cro||"________"}</aside>
    </header>
    <div className="mf-title"><h1>{rx?"Receituário":"Solicitação de exames"}</h1><time>{blank?"____ / ____ / ________":formatDate(doc.date)}</time></div>
    {blank?<div className="mf-lines">
      <div>Paciente</div><div>Endereço</div><div>CPF</div>
    </div>:<div className="mf-person">
      <strong>{person.name}</strong>
      {person.birth&&<span>Nascimento {formatDate(person.birth)}</span>}
      {person.cpf&&<span>CPF {person.cpf}</span>}
      {doc.address&&<div>{doc.address}</div>}
    </div>}
    <section className="mf-content">
      <h2>{rx?"Prescrição":"Exames solicitados"}</h2>
      {!blank&&<p>{doc.text}</p>}
      {!blank&&doc.notes.trim()&&<><h2>{rx?"Orientações":"Indicação clínica e observações"}</h2><p>{doc.notes}</p></>}
    </section>
    <section className="mf-sign">
      <strong>{clinic.name}</strong><br/>Cirurgião-dentista · CRO/{clinic.uf||"___"} {clinic.cro||"________"}
    </section>
    <footer>
      <div>{[clinic.address,clinic.phone].filter(Boolean).join("   •   ")}</div>
      {!blank&&<small>Demonstração · Sem validade clínica</small>}
    </footer>
  </article>;
}

function Editor({rx,person,clinic,setClinic,close}){
  const dialog=useRef(null),preview=useRef(null);
  const [blank,setBlank]=useState(false);
  const [error,warn]=useState("");
  const [doc,setDoc]=useState({
    date:new Date().toLocaleDateString("sv-SE"),text:"",notes:"",
    address:[person.street,person.number,person.extra,person.district,person.city,person.uf,person.zip].filter(Boolean).join(", ")
  });
  function field(name,professional=false){
    return {name,value:(professional?clinic:doc)[name]||"",onChange:e=>{
      (professional?setClinic:setDoc)({...(professional?clinic:doc),[name]:e.target.value});
      warn("");
    }};
  }
  useLayoutEffect(()=>{
    const el=dialog.current;
    el.showModal();
    const resize=new ResizeObserver(([entry])=>{
      const sheet=preview.current.firstElementChild;
      const ratio=entry.contentRect.width/sheet.offsetWidth;
      sheet.style.transform="scale("+ratio+")";
      preview.current.style.height=sheet.offsetHeight*ratio+"px";
    });
    resize.observe(preview.current);
    return ()=>{resize.disconnect();el.close()};
  },[]);
  function print(e){
    e.preventDefault();
    if(!clinic.name.trim()||!clinic.address.trim()||(!blank&&(!doc.text.trim()||(rx&&!doc.address.trim())))){
      warn("Preencha todos os campos obrigatórios.");return;
    }
    const sheet=preview.current.firstElementChild;
    if(sheet.scrollHeight>sheet.clientHeight+1||sheet.querySelector(".mf-content").scrollHeight>sheet.querySelector(".mf-content").clientHeight+1){
      warn("O texto ultrapassa uma folha A4. Reduza o conteúdo antes de imprimir.");return;
    }
    window.print();
  }
  const paper=<Letterhead blank={blank} person={person} clinic={clinic} doc={doc} rx={rx}/>;
  return createPortal(<>
    <dialog ref={dialog} className="mf-editor" aria-labelledby="document-name" onCancel={close}>
      <form autoComplete="off" onSubmit={print}>
        <header><div><h2 id="document-name">{rx?"Receita simples":"Pedido de exames"}</h2><span>{person.name}</span></div>
          <button className="icon-button" type="button" aria-label="Fechar documento" onClick={close}><X size={19}/></button></header>
        <div className="mf-workspace">
          <div className="mf-fields">
            <p>Use apenas pacientes fictícios. {rx?"Modelo de receita simples, sem receituário especial. ":""}Os dados do profissional ficam nesta aba.</p>
            <label className="mf-blank"><input type="checkbox" checked={blank} onChange={e=>{setBlank(e.target.checked);warn("")}}/>Imprimir timbre para preencher à mão</label>
            {!blank&&<><label>Data *<input type="date" required {...field("date")}/></label>
            <label>Endereço do paciente{rx?" *":""}<textarea maxLength={260} rows={2} required={rx} {...field("address")}/></label>
            <label>{rx?"Prescrição *":"Exames solicitados *"}
              <textarea required rows={6} {...field("text")} placeholder={rx?"Informe medicamento, apresentação, quantidade, via, modo de uso e duração.":"Digite um exame por linha, indicando a região quando necessário."}/>
            </label>
            <label>{rx?"Orientações adicionais":"Indicação clínica e observações"}<textarea rows={2} {...field("notes")}/></label></>}
            <h3>Profissional e consultório</h3>
            <label>Nome completo do dentista *<input required maxLength={85} {...field("name",true)}/></label>
            <div className="mf-cro">
              <label>UF do CRO *<select required {...field("uf",true)}><option value="">UF</option>{ufs.map(u=><option key={u}>{u}</option>)}</select></label>
              <label>Número do CRO *<input required inputMode="numeric" pattern="[0-9]+" maxLength={12} {...field("cro",true)}/></label>
            </div>
            <label>Endereço completo do consultório *<textarea required rows={2} maxLength={220} {...field("address",true)}/></label>
            <label>Telefone do consultório<input type="tel" maxLength={24} {...field("phone",true)}/></label>
          </div>
          <div className="mf-preview">
            <div className="eyebrow">PRÉVIA · A4</div>
            <div ref={preview} className="mf-scale">{paper}</div>
          </div>
        </div>
        <footer>
          {error?<span role="alert">{error}</span>:<small>Na impressão, desative os cabeçalhos e rodapés do navegador.</small>}
          <button className="primary-button"><Printer size={16}/>Imprimir em A4</button>
        </footer>
      </form>
    </dialog>
    <div className="mf-print" aria-hidden="true">{paper}</div>
  </>,document.body);
}

export default function ClinicalDocuments({person,clinic,setClinic}){
  const [kind,open]=useState(null);
  return <div className="clinical-docs">
    <h4>Documentos</h4>
    <button onClick={()=>open("rx")}><FileText size={17}/>Receita simples</button>
    <button onClick={()=>open("exam")}><ClipboardList size={17}/>Pedido de exames</button>
    {kind&&<Editor rx={kind==="rx"} person={person} clinic={clinic} setClinic={setClinic} close={()=>open(null)}/>}
  </div>
}
