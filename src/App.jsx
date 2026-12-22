import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Odontogram from "./Odontogram.jsx";
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, CalendarDays,
  CalendarCheck, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight,
  CircleDollarSign, Clock3, CreditCard, FileText, Filter, LayoutDashboard,
  Mail, Menu, MoreHorizontal, Plus, Search, Settings2, ShieldCheck, Sparkles,
  Stethoscope, Users, Wallet, X, UserRound, ClipboardList, Smile, TrendingUp,
  Phone, Eye, SlidersHorizontal, Layers3, ScanFace, LogOut, Command
} from "lucide-react";

const nav = [
  { id: "overview", label: "Visão geral", icon: LayoutDashboard, group: "CLÍNICA" },
  { id: "agenda", label: "Agenda", icon: CalendarDays },
  { id: "patients", label: "Pacientes", icon: Users },
  { id: "records", label: "Prontuários", icon: ClipboardList, group: "CUIDADO" },
  { id: "odontogram", label: "Odontograma", icon: ScanFace },
  { id: "treatments", label: "Tratamentos", icon: Smile },
  { id: "finance", label: "Financeiro", icon: Wallet, group: "GESTÃO" },
  { id: "settings", label: "Ajustes", icon: Settings2 }
];

const seedPatients = [
  { id: "MF-1048", name: "Ana Clara Martins", initials: "AM", phone: "(11) 98842-1020", email: "ana.martins@email.com", last: "12 dez 2026", next: "18 dez · 09:00", status: "Em acompanhamento", tone: "sage", treatment: "Facetas em resina", progress: 72 },
  { id: "MF-1047", name: "Roberto Almeida", initials: "RA", phone: "(11) 97731-8821", email: "roberto.a@email.com", last: "10 dez 2026", next: "Hoje · 09:30", status: "Em tratamento", tone: "blue", treatment: "Implante dentário", progress: 48 },
  { id: "MF-1046", name: "Mariana Costa", initials: "MC", phone: "(11) 99650-4412", email: "mariana.c@email.com", last: "08 dez 2026", next: "Hoje · 10:30", status: "Em acompanhamento", tone: "sand", treatment: "Lentes de contato", progress: 86 },
  { id: "MF-1045", name: "Pedro Henrique", initials: "PH", phone: "(11) 98120-6733", email: "pedro.h@email.com", last: "02 dez 2026", next: "Hoje · 13:30", status: "Em tratamento", tone: "lavender", treatment: "Ortodontia", progress: 35 },
  { id: "MF-1044", name: "Juliana Ribeiro", initials: "JR", phone: "(11) 99220-5318", email: "juliana.r@email.com", last: "28 nov 2026", next: "Hoje · 15:00", status: "Ativo", tone: "rose", treatment: "Clareamento", progress: 100 }
];

const seedAppointments = [
  { id: 1, time: "08:30", name: "Ana Clara Martins", initials: "AM", procedure: "Avaliação estética", duration: "45 min", status: "Confirmada", tone: "sage", professional: "Dr. Marcelo" },
  { id: 2, time: "09:30", name: "Roberto Almeida", initials: "RA", procedure: "Implante dentário", duration: "90 min", status: "Em atendimento", tone: "blue", professional: "Dr. Marcelo" },
  { id: 3, time: "10:30", name: "Mariana Costa", initials: "MC", procedure: "Facetas em resina", duration: "60 min", status: "Confirmada", tone: "sand", professional: "Dra. Camila" },
  { id: 4, time: "13:30", name: "Pedro Henrique", initials: "PH", procedure: "Manutenção ortodôntica", duration: "40 min", status: "Aguardando", tone: "lavender", professional: "Dr. Marcelo" },
  { id: 5, time: "15:00", name: "Juliana Ribeiro", initials: "JR", procedure: "Clareamento", duration: "50 min", status: "Confirmada", tone: "rose", professional: "Dra. Camila" }
];

const treatments = [
  { title: "Reabilitação oral", subtitle: "Função, equilíbrio e naturalidade.", count: 28, icon: Layers3, tone: "sage", detail: "Planejamento individual e reabilitação." },
  { title: "Facetas & lentes", subtitle: "Estética com atenção aos detalhes.", count: 36, icon: Smile, tone: "sand", detail: "Estética do sorriso e harmonia facial." },
  { title: "Implantodontia", subtitle: "Precisão em cada etapa.", count: 42, icon: Stethoscope, tone: "blue", detail: "Planejamento e reabilitação com implantes." },
  { title: "Ortodontia", subtitle: "Acompanhamento contínuo.", count: 54, icon: ScanFace, tone: "lavender", detail: "Alinhamento e acompanhamento dentário." },
  { title: "Clareamento", subtitle: "Um sorriso com a sua identidade.", count: 31, icon: Sparkles, tone: "rose", detail: "Protocolos supervisionados." },
  { title: "Avaliação clínica", subtitle: "O primeiro passo do cuidado.", count: 57, icon: ClipboardList, tone: "sage", detail: "Consulta inicial e plano individual." }
];

const revenue = [
  { month: "JUL", amount: 18 }, { month: "AGO", amount: 22 },
  { month: "SET", amount: 20 }, { month: "OUT", amount: 27 },
  { month: "NOV", amount: 24 }, { month: "DEZ", amount: 31 }
];

const money = (v) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(v);
const dateLong = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "2-digit", month: "long" }).format(new Date());

function BrandMark({ large = false }) {
  return <div className={"mf-mark" + (large ? " mf-mark-large" : "")}><span>MF</span><i /></div>;
}

function Rail({ page, setPage, mobileOpen, setMobileOpen }) {
  return <>
    {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Fechar menu" />}
    <aside className={"studio-rail" + (mobileOpen ? " rail-open" : "")}>
      <div className="rail-brand"><BrandMark /><span className="rail-brand-name">MARCELO FIGUEIREDO<small>ODONTOLOGIA</small></span></div>
      <div className="rail-label">ESPAÇO CLÍNICO</div>
      <nav className="rail-nav">
        {nav.map((item) => {
          const Icon = item.icon;
          return <React.Fragment key={item.id}>
            {item.group && <div className="rail-group">{item.group}</div>}
            <button title={item.label} aria-label={item.label} className={"rail-link" + (page === item.id ? " selected" : "")} onClick={() => { setPage(item.id); setMobileOpen(false); }}>
              <Icon size={19} strokeWidth={1.7} /><span>{item.label}</span>{page === item.id && <i />}
            </button>
          </React.Fragment>;
        })}
      </nav>
      <div className="rail-bottom">
        <button className="rail-help" title="Ajuda"><span>?</span></button>
        <div className="rail-profile"><div className="doctor-avatar">MF</div><div><b>Dr. Marcelo</b><small>Administrador</small></div><MoreHorizontal size={17} /></div>
      </div>
    </aside>
  </>;
}

function Topbar({ title, query, setQuery, onNew, setMobileOpen, onNotifications }) {
  return <header className="studio-topbar">
    <div className="topbar-heading">
      <button className="mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Abrir menu"><Menu size={20} /></button>
      <div><div className="micro-label">MF ODONTOLOGIA <span> / </span> {title.toUpperCase()}</div><h1>{title}</h1></div>
    </div>
    <div className="topbar-tools">
      <label className="studio-search"><Search size={16} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar paciente ou procedimento" /><kbd><Command size={11} /> K</kbd></label>
      <button className="top-icon" onClick={onNotifications} aria-label="Notificações"><Bell size={18} /><i /></button>
      <button className="new-appointment" onClick={onNew}><Plus size={16} /><span>Novo atendimento</span></button>
    </div>
  </header>;
}

function PageIntro({ index, eyebrow, title, description, action, onAction }) {
  return <motion.div className="page-intro" initial={{ opacity: 0, y: 18, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: .55, ease: [.22, 1, .36, 1] }}>
    <div><div className="micro-label"><span className="intro-index">{index}</span> {eyebrow}</div><h2>{title}</h2><p>{description}</p></div>
    {action && <button className="outline-action" onClick={onAction}><Plus size={16} />{action}</button>}
  </motion.div>;
}

function StatLine({ label, value, change, icon: Icon }) {
  return <motion.div className="stat-line" whileHover={{ y: -3 }} transition={{ duration: .2 }}>
    <div className="stat-line-icon"><Icon size={17} /></div><div className="stat-line-copy"><span>{label}</span><strong>{value}</strong><small><ArrowUpRight size={12} /> {change}</small></div>
  </motion.div>;
}

function PatientAvatar({ patient, size = "normal" }) {
  return <div className={"patient-avatar " + patient.tone + (size === "large" ? " avatar-large" : "")}>{patient.initials}</div>;
}

function AppointmentItem({ item, index, onSelect }) {
  return <motion.button className="appointment-item" onClick={() => onSelect(item)} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * .07, duration: .4 }}>
    <div className="appointment-clock"><b>{item.time}</b><span>{item.duration}</span></div>
    <PatientAvatar patient={item} />
    <div className="appointment-detail"><b>{item.name}</b><span>{item.procedure} <i>·</i> {item.professional}</span></div>
    <span className={"appointment-status " + (item.status === "Em atendimento" ? "in-progress" : item.status === "Aguardando" ? "waiting" : "confirmed")}>{item.status}</span>
    <ArrowRight className="appointment-arrow" size={16} />
  </motion.button>;
}

function Overview({ setPage, setModal, appointments, setSelectedPatient }) {
  const [selectedDay, setSelectedDay] = useState(0);
  const days = ["14", "15", "16", "17", "18", "19"];
  const todayAppointments = selectedDay === 0 ? appointments : appointments.slice().reverse();
  return <motion.div className="page-stack" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .3 }}>
    <section className="signature-hero">
      <div className="hero-grain" />
      <div className="hero-copy">
        <div className="hero-kicker"><span /> CONSULTÓRIO · EXPERIÊNCIA CLÍNICA</div>
        <h2>Precisão em cada detalhe.<br /><em>Cuidado em cada encontro.</em></h2>
        <p>Bom dia, Dr. Marcelo. Seu consultório está pronto para mais um dia de bons encontros.</p>
        <div className="hero-bottom"><span><CalendarDays size={14} /> {dateLong}</span><span className="hero-divider" /><span><i className="pulse-dot" /> Consultório em atividade</span></div>
      </div>
      <motion.div className="hero-object" aria-hidden="true" initial={{opacity:0,scale:.72,rotateY:-28}} animate={{opacity:1,scale:1,rotateY:0}} transition={{duration:1.15,delay:.18,ease:[.22,1,.36,1]}}>
        <div className="hero-orbit orbit-a" /><div className="hero-orbit orbit-b" /><div className="hero-orbit orbit-c" />
        <motion.div className="hero-tooth-stage" animate={{y:[0,-10,0],rotateZ:[-2,2,-2],rotateY:[-9,9,-9]}} transition={{duration:7,repeat:Infinity,ease:"easeInOut"}}>
          <div className="hero-tooth-halo"/>
          <svg className="hero-tooth-3d" viewBox="0 0 220 250" fill="none">
            <defs>
              <linearGradient id="toothBody" x1="43" y1="22" x2="176" y2="230" gradientUnits="userSpaceOnUse"><stop stopColor="#FFF9E9"/><stop offset=".34" stopColor="#E9DCC0"/><stop offset=".68" stopColor="#C6AA7B"/><stop offset="1" stopColor="#F6EBD3"/></linearGradient>
              <linearGradient id="toothShade" x1="42" y1="65" x2="184" y2="160" gradientUnits="userSpaceOnUse"><stop stopColor="#FFFFFF" stopOpacity=".9"/><stop offset="1" stopColor="#A98755" stopOpacity=".25"/></linearGradient>
              <filter id="toothShadow" x="0" y="0" width="220" height="250" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="8"/></filter>
            </defs>
            <ellipse cx="110" cy="226" rx="54" ry="10" fill="#071B12" opacity=".45" filter="url(#toothShadow)"/>
            <path d="M49 31C66 15 88 24 109 31C131 23 155 15 173 33C198 58 177 102 164 132C150 165 150 221 126 226C108 230 112 165 99 163C85 161 83 224 64 226C40 228 39 169 26 133C12 95 23 55 49 31Z" fill="url(#toothBody)" stroke="#F8EBD0" strokeWidth="3"/>
            <path d="M47 42C68 29 86 40 108 47C132 39 153 28 171 46C184 60 173 92 158 112C142 132 125 141 108 137C88 133 69 119 53 98C39 79 34 55 47 42Z" fill="url(#toothShade)" opacity=".85"/>
            <path d="M56 50C73 40 89 52 108 57C129 50 148 39 162 53" stroke="#FFFDF4" strokeWidth="5" strokeLinecap="round" opacity=".75"/>
            <path d="M109 59C104 91 108 119 111 150" stroke="#B69665" strokeWidth="2" opacity=".5"/>
            <path d="M42 92C61 119 82 131 107 135C133 139 153 124 171 92" stroke="#FFF8E9" strokeWidth="2" opacity=".65"/>
          </svg>
          <div className="hero-tooth-caption"><span>MF</span><i>ODONTOLOGIA</i></div>
        </motion.div>
        <motion.div className="hero-float-chip chip-top" animate={{y:[0,-7,0],x:[0,3,0]}} transition={{duration:4.5,repeat:Infinity,ease:"easeInOut"}}><span className="chip-dot"/> PRECISÃO CLÍNICA</motion.div>
        <motion.div className="hero-float-chip chip-bottom" animate={{y:[0,6,0],x:[0,-3,0]}} transition={{duration:5.2,repeat:Infinity,ease:"easeInOut"}}><Sparkles size={13}/> CUIDADO EM CADA DETALHE</motion.div>
        <div className="hero-coordinate">CLINICAL DESIGN / 01</div><div className="hero-cross">✳</div>
      </motion.div>
      <div className="hero-serial">01 — 06 / MF</div>
    </section>

    <div className="overview-stats">
      <StatLine icon={CalendarCheck} label="Atendimentos hoje" value="05" change="+2 esta semana" />
      <StatLine icon={Users} label="Pacientes ativos" value="248" change="+8,4% neste mês" />
      <StatLine icon={Activity} label="Agenda ocupada" value="86%" change="+5,2% no mês" />
      <StatLine icon={CircleDollarSign} label="Receita em dezembro" value="R$ 31,2 mil" change="+12,8% no mês" />
    </div>

    <div className="overview-grid">
      <section className="agenda-feature">
        <div className="section-head">
          <div><div className="micro-label">SEU TEMPO, BEM CUIDADO</div><h3>Agenda do consultório<span className="heading-dot">.</span></h3></div>
          <button className="text-action" onClick={() => setPage("agenda")}>Abrir agenda <ArrowUpRight size={15} /></button>
        </div>
        <div className="day-selector">{days.map((day, i) => <button key={day} className={selectedDay === i ? "day-active" : ""} onClick={() => setSelectedDay(i)}><small>{["SEG","TER","QUA","QUI","SEX","SÁB"][i]}</small><b>{day}</b>{i === 0 && <i />}</button>)}</div>
        <div className="appointment-list">{todayAppointments.slice(0, 4).map((item, i) => <AppointmentItem key={item.id} item={item} index={i} onSelect={(a) => setSelectedPatient(a.name)} />)}</div>
        <button className="add-slot" onClick={() => setModal("appointment")}><Plus size={15} /> Adicionar horário à agenda</button>
      </section>

      <aside className="studio-aside">
        <section className="focus-card">
          <div className="focus-top"><span className="micro-label">FOCO DO DIA</span><span className="focus-number">01 / 03</span></div>
          <div className="focus-icon"><ScanFace size={22} /></div>
          <h3>Experiência do paciente</h3>
          <p>Pequenos detalhes constroem uma experiência de cuidado memorável.</p>
          <div className="focus-progress"><span /></div>
          <div className="focus-foot"><span>Retornos confirmados</span><b>72%</b></div>
        </section>
        <section className="mini-revenue">
          <div className="mini-revenue-head"><div><div className="micro-label">VISÃO FINANCEIRA</div><h3>Ritmo do mês</h3></div><span><TrendingUp size={16} /></span></div>
          <div className="mini-revenue-value">R$ 31.200 <small>+12,8%</small></div>
          <div className="spark-bars">{revenue.map((r, i) => <div key={r.month} className={i === 5 ? "bar-current" : ""} style={{ height: (r.amount * 2.25) + "px" }}><i /><small>{r.month}</small></div>)}</div>
          <button className="text-action" onClick={() => setPage("finance")}>Ver financeiro <ArrowUpRight size={14} /></button>
        </section>
      </aside>
    </div>

    <div className="bottom-note"><span><ShieldCheck size={15} /> AMBIENTE DE DEMONSTRAÇÃO</span><p>Os nomes, números e movimentações exibidos são ilustrativos. Nenhum dado clínico real está conectado.</p><span className="note-signature">MF / 2026</span></div>
  </motion.div>;
}

function AgendaPage({ appointments, setModal, onSelect }) {
  const [view, setView] = useState("Semana");
  const [day, setDay] = useState("14");
  return <motion.div className="page-stack" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
    <PageIntro index="02" eyebrow="ORGANIZAÇÃO DO TEMPO" title="Agenda viva" description="Uma visão clara do ritmo da clínica e de cada encontro." action="Novo horário" onAction={() => setModal("appointment")} />
    <div className="agenda-toolbar"><div className="agenda-period"><button><ChevronLeft size={17}/></button><b>14 — 19 de dezembro, 2026</b><button><ChevronRight size={17}/></button><span>Hoje</span></div><div className="agenda-view">{["Dia","Semana","Mês"].map(v => <button key={v} className={view === v ? "view-selected" : ""} onClick={() => setView(v)}>{v}</button>)}</div></div>
    <section className="week-strip">{["SEG 14","TER 15","QUA 16","QUI 17","SEX 18","SÁB 19"].map((v,i) => <button key={v} className={day === v.split(" ")[1] ? "week-selected" : ""} onClick={() => setDay(v.split(" ")[1])}><small>{v.split(" ")[0]}</small><b>{v.split(" ")[1]}</b><i /></button>)}</section>
    <section className="agenda-board">
      <div className="board-heading"><div><div className="micro-label">SEGUNDA-FEIRA, 14 DE DEZEMBRO</div><h3>Atendimentos <span>·</span> {appointments.length} horários</h3></div><button className="outline-action"><SlidersHorizontal size={15}/> Filtrar</button></div>
      {appointments.map((item, i) => <AppointmentItem key={item.id} item={item} index={i} onSelect={onSelect} />)}
      <button className="add-slot board-add" onClick={() => setModal("appointment")}><Plus size={15}/> Reservar novo horário</button>
    </section>
  </motion.div>;
}

function PatientsPage({ patients, query, onSelect, setModal }) {
  const filtered = patients.filter(p => (p.name + p.id + p.phone + p.treatment).toLowerCase().includes(query.toLowerCase()));
  return <motion.div className="page-stack" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
    <PageIntro index="03" eyebrow="RELACIONAMENTO E HISTÓRICO" title="Pessoas, não prontuários." description="Cada sorriso tem uma história. Encontre os dados e acompanhe cada jornada." action="Novo paciente" onAction={() => setModal("patient")} />
    <div className="patient-summary"><div><span>BASE DE PACIENTES</span><b>{patients.length.toString().padStart(2,"0")}</b><small>registros nesta demonstração</small></div><div><span>EM ACOMPANHAMENTO</span><b>18</b><small>jornadas ativas</small></div><div><span>RETORNOS ESTA SEMANA</span><b>12</b><small>consultas programadas</small></div></div>
    <div className="list-heading"><div><h3>Visão de pacientes</h3><span>{filtered.length} resultados</span></div><button className="outline-action"><Filter size={15}/> Refinar lista</button></div>
    <div className="patient-grid">{filtered.map((p,i) => <motion.button key={p.id} className="patient-card" onClick={() => onSelect(p.name)} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .06 }} whileHover={{ y: -4 }}>
      <div className="patient-card-top"><PatientAvatar patient={p} size="large"/><span className="patient-id">{p.id}</span><MoreHorizontal size={18}/></div>
      <h3>{p.name}</h3><p>{p.treatment}</p>
      <div className="patient-progress"><span style={{ width: p.progress + "%" }}/></div>
      <div className="patient-card-foot"><span>{p.status}</span><b>{p.progress}%</b></div>
      <div className="patient-next"><CalendarDays size={14}/><span>Próximo encontro</span><b>{p.next}</b></div>
    </motion.button>)}</div>
    {filtered.length === 0 && <div className="empty-state">Nenhum paciente encontrado. Tente outro nome ou código.</div>}
  </motion.div>;
}

function RecordsPage({ patients, onSelect }) {
  return <motion.div className="page-stack" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
    <PageIntro index="04" eyebrow="MEMÓRIA CLÍNICA" title="Histórias em evolução." description="Acompanhe cada etapa do cuidado com contexto, clareza e continuidade." />
    <div className="records-layout"><div className="records-list"><div className="list-heading"><div><h3>Jornadas recentes</h3><span>Registros ilustrativos</span></div><button className="outline-action"><Filter size={15}/> Filtrar</button></div>
      {patients.slice(0,4).map((p,i) => <button className="record-row" key={p.id} onClick={() => onSelect(p.name)}><PatientAvatar patient={p}/><div><b>{p.name}</b><span>{p.treatment}</span><small>Último registro · {p.last}</small></div><span className="record-step">{["AVALIAÇÃO","PLANEJAMENTO","EXECUÇÃO","RETORNO"][i]}</span><ArrowRight size={16}/></button>)}
    </div><aside className="records-aside"><div className="record-emblem"><ClipboardList size={28}/></div><div className="micro-label">MF / CLINICAL RECORD</div><h3>O cuidado continua depois da consulta.</h3><p>Um espaço para organizar avaliações, procedimentos, imagens e evolução de cada paciente.</p><div className="record-feature"><CheckCircle2 size={15}/> Linha do tempo clínica</div><div className="record-feature"><CheckCircle2 size={15}/> Plano de tratamento</div><div className="record-feature"><CheckCircle2 size={15}/> Documentos e anexos</div><div className="record-warning"><ShieldCheck size={16}/> Prontuários reais exigem autenticação, controle de acesso e armazenamento seguro.</div></aside></div>
  </motion.div>;
}

function TreatmentsPage() {
  return <motion.div className="page-stack" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
    <PageIntro index="05" eyebrow="ESPECIALIDADES E PROCEDIMENTOS" title="Técnica com identidade." description="Os principais cuidados organizados em uma experiência simples e elegante." action="Novo procedimento" />
    <div className="treatment-grid">{treatments.map((t,i) => { const Icon=t.icon; return <motion.article key={t.title} className="treatment-tile" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .06 }} whileHover={{ y: -5 }}><div className={"treatment-symbol " + t.tone}><Icon size={22}/></div><span className="treatment-count">{String(t.count).padStart(2,"0")} <small>pacientes</small></span><h3>{t.title}</h3><p>{t.subtitle}</p><div className="treatment-tile-bottom"><span>{t.detail}</span><ArrowUpRight size={16}/></div></motion.article>; })}</div>
  </motion.div>;
}

function FinancePage() {
  return <motion.div className="page-stack" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
    <PageIntro index="06" eyebrow="GESTÃO COM CLAREZA" title="Saúde financeira." description="Uma leitura simples do movimento e dos resultados da clínica." action="Novo lançamento" />
    <div className="finance-highlight"><div><div className="micro-label">RECEITA REGISTRADA · DEZEMBRO</div><strong>R$ 31.200</strong><span><ArrowUpRight size={14}/> 12,8% em relação ao mês anterior</span></div><div className="finance-orbit"><div><small>RESULTADO</small><b>R$ 17.000</b><i>após despesas</i></div></div></div>
    <div className="finance-stats"><div><span>DESPESAS</span><b>R$ 14.200</b><small>+4,2% no mês</small></div><div><span>CONSULTAS REALIZADAS</span><b>186</b><small>+11,2% no mês</small></div><div><span>TICKET MÉDIO</span><b>R$ 167</b><small>média por atendimento</small></div></div>
    <section className="revenue-panel"><div className="section-head"><div><div className="micro-label">EVOLUÇÃO MENSAL</div><h3>Receita ao longo do tempo<span className="heading-dot">.</span></h3></div><span className="chart-legend"><i/> Receita em milhares</span></div><div className="revenue-chart">{revenue.map((r,i)=><div className="revenue-column" key={r.month}><div className="revenue-value">{r.amount}k</div><div className={"revenue-bar" + (i===5?" current":"")} style={{height:(r.amount*7)+"px"}}/><small>{r.month}</small></div>)}</div></section>
  </motion.div>;
}

function SettingsPage() {
  return <motion.div className="page-stack" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
    <PageIntro index="07" eyebrow="IDENTIDADE E PREFERÊNCIAS" title="A clínica, do seu jeito." description="Personalize os dados e prepare o ambiente para sua equipe." />
    <div className="settings-layout"><section className="settings-sheet"><div className="settings-brand"><BrandMark large/><div><div className="micro-label">IDENTIDADE DO CONSULTÓRIO</div><h3>Dr. Marcelo Figueiredo</h3><p>Implantodontia · Reabilitação oral · Estética</p></div><button className="outline-action">Editar identidade</button></div>{[["Dados da clínica","Endereço, contato e horários de atendimento."],["Equipe e permissões","Acesso de profissionais e colaboradores."],["Notificações","Lembretes e avisos de consultas."],["Segurança e privacidade","Acesso, auditoria e proteção de dados."]].map((item,i)=><button className="settings-row" key={item[0]}><div><b>{item[0]}</b><span>{item[1]}</span></div><ArrowRight size={17}/></button>)}</section><aside className="security-card"><ShieldCheck size={24}/><div className="micro-label">PRIVACIDADE EM PRIMEIRO LUGAR</div><h3>Confiança também faz parte do cuidado.</h3><p>Antes de usar dados reais, conecte autenticação, banco seguro, perfis de acesso, trilha de auditoria e backups em conformidade com a LGPD.</p><span>STATUS · PROTÓTIPO VISUAL</span></aside></div>
  </motion.div>;
}

function PatientDrawer({ patient, onClose }) {
  if (!patient) return null;
  return <motion.div className="drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => { if(e.target===e.currentTarget) onClose(); }}>
    <motion.aside className="patient-drawer" initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 60, opacity: 0 }} transition={{ duration: .32, ease: [.22,1,.36,1] }}>
      <div className="drawer-top"><span className="micro-label">MF / PERFIL DO PACIENTE</span><button className="close-button" onClick={onClose}><X size={18}/></button></div>
      <div className="drawer-person"><div className="drawer-avatar">{patient.initials}</div><div><h2>{patient.name}</h2><span>{patient.id} · {patient.status}</span></div></div>
      <div className="drawer-section"><div className="micro-label">JORNADA ATUAL</div><h3>{patient.treatment}</h3><div className="drawer-progress"><span style={{width:patient.progress+"%"}}/></div><div className="drawer-progress-label"><span>Etapas concluídas</span><b>{patient.progress}%</b></div></div>
      <div className="drawer-section"><div className="micro-label">CONTATO</div><div className="drawer-contact"><Phone size={15}/>{patient.phone}</div><div className="drawer-contact"><Mail size={15}/>{patient.email}</div></div>
      <div className="drawer-section"><div className="micro-label">HISTÓRICO</div><div className="timeline-entry"><i/><div><b>Próximo encontro</b><span>{patient.next}</span></div></div><div className="timeline-entry"><i/><div><b>Última visita</b><span>{patient.last}</span></div></div></div>
      <div className="drawer-disclaimer"><ShieldCheck size={16}/> Informações demonstrativas. Prontuário real ainda não conectado.</div>
      <button className="drawer-primary" onClick={onClose}>Fechar perfil <ArrowRight size={15}/></button>
    </motion.aside>
  </motion.div>;
}

function Modal({ type, onClose, onSave }) {
  const isPatient = type === "patient";
  return <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => { if(e.target===e.currentTarget) onClose(); }}>
    <motion.div className="studio-modal" initial={{ opacity: 0, y: 22, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .98 }} transition={{ duration: .25 }}>
      <div className="modal-top"><div><div className="micro-label">{isPatient ? "NOVO REGISTRO" : "ORGANIZAÇÃO DA AGENDA"}</div><h2>{isPatient ? "Adicionar paciente" : "Novo atendimento"}</h2><p>{isPatient ? "Comece uma nova jornada de cuidado." : "Reserve um horário para o próximo encontro."}</p></div><button className="close-button" onClick={onClose}><X size={18}/></button></div>
      <form onSubmit={e => { e.preventDefault(); const data = new FormData(e.currentTarget); onSave({ name: data.get("name"), phone: data.get("phone"), email: data.get("email"), time: data.get("time"), procedure: data.get("procedure"), date: data.get("date") }); }}>
        <label className="field"><span>Nome completo</span><input name="name" required placeholder="Nome do paciente"/></label>
        {isPatient ? <><label className="field"><span>Telefone</span><input name="phone" required placeholder="(00) 00000-0000"/></label><label className="field"><span>E-mail</span><input name="email" type="email" placeholder="email@exemplo.com"/></label></> : <><div className="field-row"><label className="field"><span>Data</span><input name="date" type="date" defaultValue="2026-12-15" required/></label><label className="field"><span>Horário</span><input name="time" type="time" defaultValue="09:00" required/></label></div><label className="field"><span>Procedimento</span><select name="procedure" defaultValue=""><option value="" disabled>Selecione o procedimento</option>{treatments.map(t=><option key={t.title}>{t.title}</option>)}</select></label></>}
        <div className="modal-actions"><button type="button" className="cancel-button" onClick={onClose}>Cancelar</button><button type="submit" className="save-button"><Check size={16}/> {isPatient ? "Salvar paciente" : "Adicionar à agenda"}</button></div>
      </form>
    </motion.div>
  </motion.div>;
}

export default function App() {
  const [page, setPage] = useState("overview");
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [toast, setToast] = useState("");
  const [patients, setPatients] = useState(seedPatients);
  const [appointments, setAppointments] = useState(seedAppointments);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const title = useMemo(() => nav.find(n => n.id === page)?.label || "Visão geral", [page]);
  const showToast = (message) => { setToast(message); window.setTimeout(() => setToast(""), 3200); };
  const patientForDrawer = useMemo(() => patients.find(p => p.name === selectedPatient) || (selectedPatient ? { ...seedPatients[0], name: selectedPatient } : null), [patients, selectedPatient]);
  const saveForm = (data) => {
    if (modal === "patient") {
      const initials = data.name.split(" ").slice(0,2).map(x => x[0]).join("").toUpperCase();
      setPatients(prev => [{ id: "MF-" + (1050 + prev.length), name: data.name, initials, phone: data.phone, email: data.email || "Não informado", last: "Novo cadastro", next: "A definir", status: "Novo paciente", tone: "sage", treatment: "Avaliação clínica", progress: 0 }, ...prev]);
      setPage("patients"); showToast("Paciente adicionado à demonstração.");
    } else {
      const initials = data.name.split(" ").slice(0,2).map(x => x[0]).join("").toUpperCase();
      setAppointments(prev => [...prev, { id: Date.now(), time: data.time, name: data.name, initials, procedure: data.procedure, duration: "45 min", status: "Aguardando", tone: "sage", professional: "Dr. Marcelo" }].sort((a,b)=>a.time.localeCompare(b.time)));
      setPage("agenda"); showToast("Atendimento adicionado à agenda de demonstração.");
    }
    setModal(null);
  };
  const openPatient = (name) => {
    const found = patients.find(p => p.name === name);
    if (found) setSelectedPatient(found.name);
    else setSelectedPatient(name);
  };
  const pages = {
    overview: <Overview setPage={setPage} setModal={setModal} appointments={appointments} setSelectedPatient={openPatient}/>,
    agenda: <AgendaPage appointments={appointments} setModal={setModal} onSelect={a => openPatient(a.name)}/>,
    patients: <PatientsPage patients={patients} query={query} onSelect={openPatient} setModal={setModal}/>,
    records: <RecordsPage patients={patients} onSelect={openPatient}/>,
    odontogram: <Odontogram/>,
    treatments: <TreatmentsPage/>,
    finance: <FinancePage/>,
    settings: <SettingsPage/>
  };
  return <div className="clinical-app">
    <Rail page={page} setPage={setPage} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}/>
    <main className="studio-main">
      <Topbar title={title} query={query} setQuery={setQuery} onNew={() => setModal("appointment")} setMobileOpen={setMobileOpen} onNotifications={() => setNotifications(!notifications)}/>
      <AnimatePresence mode="wait">{React.cloneElement(pages[page], { key: page })}</AnimatePresence>
      <footer className="studio-footer"><span>© 2026 · MARCELO FIGUEIREDO ODONTOLOGIA</span><span><i/> MF ODONTOLOGIA <b>·</b> AMBIENTE DEMONSTRATIVO</span></footer>
    </main>
    <AnimatePresence>{modal && <Modal type={modal} onClose={() => setModal(null)} onSave={saveForm}/>}</AnimatePresence>
    <AnimatePresence>{selectedPatient && <PatientDrawer patient={patientForDrawer} onClose={() => setSelectedPatient(null)}/>}</AnimatePresence>
    <AnimatePresence>{notifications && <motion.div className="notification-panel" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}><div className="notification-panel-head"><b>Central de avisos</b><button onClick={() => setNotifications(false)}><X size={16}/></button></div><div className="notification-item"><span className="notice-dot sage"/><div><b>Confirmação de consulta</b><p>Ana Clara confirmou o horário das 08:30.</p><small>Há 12 minutos</small></div></div><div className="notification-item"><span className="notice-dot sand"/><div><b>Atenção ao estoque</b><p>Resina composta próxima do limite mínimo.</p><small>Há 1 hora</small></div></div></motion.div>}</AnimatePresence>
    <AnimatePresence>{toast && <motion.div className="studio-toast" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}><CheckCircle2 size={17}/>{toast}</motion.div>}</AnimatePresence>
  </div>;
}