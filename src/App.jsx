import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-700.css";
import {ChevronLeft, ChevronRight, Sunrise, Sun, Rotate3D, Layers3, Pause, Play, Orbit} from "lucide-react";
import React from "react";
import { Monogram } from "./Identity";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity, AlertCircle, ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3,
  Bell, CalendarCheck, CalendarDays, Check, CheckCircle2, ChevronDown,
  CircleDollarSign, Clock3, CreditCard, Download, Eye, FilePlus2, Filter,
  LayoutDashboard, Mail, MapPin, Menu, MoreHorizontal, Package, Phone, Plus,
  Search, Settings, ShieldCheck, Smile, Stethoscope, TrendingUp, Users, Wallet,
  X, ClipboardList, UserRound
} from "lucide-react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer,
  Tooltip, XAxis, YAxis
} from "recharts";

const navItems = [
  { id: "overview", label: "Sala", icon: Orbit, section: "PRINCIPAL" },
  { id: "agenda", label: "Agenda", icon: CalendarDays },
  { id: "patients", label: "Pacientes", icon: Users },
  { id: "records", label: "Prontuários", icon: ClipboardList, section: "ATENDIMENTO" },
  { id: "treatments", label: "Tratamentos", icon: Smile },
  { id: "metrics", label: "Indicadores", icon: LayoutDashboard },
  { id: "finance", label: "Financeiro", icon: CreditCard, section: "GESTÃO" },
  { id: "inventory", label: "Estoque", icon: Package },
  { id: "reports", label: "Relatórios", icon: BarChart3 },
  { id: "settings", label: "Configurações", icon: Settings }
];

const appointments = [
  { id: 1, time: "08:30", patient: "Ana Clara Martins", procedure: "Avaliação estética", doctor: "Dr. Marcelo", status: "Confirmada", color: "mint" },
  { id: 2, time: "09:30", patient: "Roberto Almeida", procedure: "Implante dentário", doctor: "Dr. Marcelo", status: "Em atendimento", color: "blue" },
  { id: 3, time: "10:30", patient: "Mariana Costa", procedure: "Facetas em resina", doctor: "Dra. Camila", status: "Confirmada", color: "gold" },
  { id: 4, time: "13:30", patient: "Pedro Henrique", procedure: "Manutenção ortodôntica", doctor: "Dr. Marcelo", status: "Aguardando", color: "violet" },
  { id: 5, time: "15:00", patient: "Juliana Ribeiro", procedure: "Clareamento", doctor: "Dra. Camila", status: "Confirmada", color: "mint" }
];

const patients = [
  { id: "P-1048", name: "Ana Clara Martins", initials: "AM", phone: "(11) 98842-1020", email: "ana.martins@email.com", lastVisit: "12 dez, 2026", nextVisit: "18 dez, 2026", status: "Ativo", tone: "mint" },
  { id: "P-1047", name: "Roberto Almeida", initials: "RA", phone: "(11) 97731-8821", email: "roberto.a@email.com", lastVisit: "10 dez, 2026", nextVisit: "Hoje, 09:30", status: "Em tratamento", tone: "blue" },
  { id: "P-1046", name: "Mariana Costa", initials: "MC", phone: "(11) 99650-4412", email: "mariana.c@email.com", lastVisit: "08 dez, 2026", nextVisit: "Hoje, 10:30", status: "Ativo", tone: "gold" },
  { id: "P-1045", name: "Pedro Henrique", initials: "PH", phone: "(11) 98120-6733", email: "pedro.h@email.com", lastVisit: "02 dez, 2026", nextVisit: "Hoje, 13:30", status: "Em tratamento", tone: "violet" },
  { id: "P-1044", name: "Juliana Ribeiro", initials: "JR", phone: "(11) 99220-5318", email: "juliana.r@email.com", lastVisit: "28 nov, 2026", nextVisit: "Hoje, 15:00", status: "Ativo", tone: "rose" }
];

const revenueData = [
  { month: "Jul", revenue: 18500, expenses: 9800 },
  { month: "Ago", revenue: 22400, expenses: 11200 },
  { month: "Set", revenue: 20700, expenses: 10300 },
  { month: "Out", revenue: 26800, expenses: 12800 },
  { month: "Nov", revenue: 24300, expenses: 11900 },
  { month: "Dez", revenue: 31200, expenses: 14200 }
];

const weeklyData = [
  { day: "Seg", value: 12 }, { day: "Ter", value: 16 }, { day: "Qua", value: 11 },
  { day: "Qui", value: 18 }, { day: "Sex", value: 15 }, { day: "Sáb", value: 8 }
];

const money = (value) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(value);
const dateLabel = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "2-digit", month: "long", year: "numeric" }).format(new Date());

function Brand() {
  return (
    <div className="brand">
      <Monogram />
      <div className="brand-copy"><span>DR. MARCELO</span><strong>FIGUEIREDO</strong><small>ODONTOLOGIA</small></div>
    </div>
  );
}

const Sculpture=React.lazy(()=>import("./Sculpture"));

function Studio({selected,select,setPage}){
  const item=appointments[selected];
  const parts=item.patient.split(" ");
  const control=React.useRef({open:true,paused:false,yaw:0,tilt:0});
  const [open,setOpen]=useState(true);
  const [fallback,setFallback]=useState(false);
  const [paused,setPaused]=useState(false);
  const still=useReducedMotion();
  function update(change){
    Object.assign(control.current,change);
    control.current.wake?.();
  }
  function choose(index){
    if(index===selected)return;
    update({yaw:control.current.yaw+(index>selected?1:-1)*1.8});
    select(index);
  }
  return <section className="studio" aria-label="Atendimentos de hoje">
    <article className="spotlight">
      <div className="folio"><i/> Atendimento <b>{String(selected+1).padStart(2,"0")} / 05</b></div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={item.id} aria-live="polite" className="turn"
          initial={{opacity:0,rotateX:-48,y:18}} animate={{opacity:1,rotateX:0,y:0}}
          exit={{opacity:0,rotateX:42,y:-16}} transition={{duration:still?0:.26,ease:"easeOut"}}>
          <h1>{parts.slice(0,-1).join(" ")}<em>{parts.at(-1)}</em></h1>
          <p className="procedure">{item.procedure}</p>
          <div className="visit"><Clock3 size={15}/>{item.time}<i/>{item.status}</div>
        </motion.div>
      </AnimatePresence>
      <button className="enter" onClick={()=>setPage("records")}>Abrir prontuário <ArrowUpRight size={19}/></button>
    </article>
    <div className="exhibit">
      <div className="instrument" style={{animationPlayState:paused?"paused":"running"}} aria-hidden="true">
        <svg viewBox="0 0 500 500">
          <circle cx="250" cy="250" r="223" fill="none" stroke="currentColor" opacity=".26"/>
          {Array.from({length:120},(_,i)=><path key={i} d={i%10?"M250 20v4":"M250 15v13"} transform={`rotate(${i*3} 250 250)`} stroke="currentColor" opacity={i%10?.42:.95}/>)}
          <path d="M27 250a223 223 0 0 1 112-193M473 250a223 223 0 0 1-112 193" fill="none" stroke="currentColor"/>
          <circle cx="27" cy="250" r="3" fill="currentColor"/><circle cx="473" cy="250" r="3" fill="currentColor"/>
        </svg>
      </div>
      <React.Suspense fallback={<div className="loading"><Monogram/></div>}>
        <Sculpture control={control} setFallback={setFallback}/>
      </React.Suspense>
      <div className="model-tools" hidden={fallback}>
        <button title="Girar modelo" aria-label="Girar modelo" onClick={()=>update({yaw:control.current.yaw+Math.PI/2})}><Rotate3D size={18}/></button>
        <button onClick={()=>{update({open:!open});setOpen(!open)}}><Layers3 size={15}/>{open?"Montar implante":"Separar peças"}</button>
        {!still&&<button aria-label={paused?"Retomar rotação":"Pausar rotação"} onClick={()=>{update({paused:!paused});setPaused(!paused)}}>{paused?<Play size={15}/>:<Pause size={15}/>}</button>}
      </div>
    </div>
    <aside className="sequence">
      <div className="sequence-head"><h2>Agenda de hoje</h2><button onClick={()=>setPage("agenda")} aria-label="Ver agenda completa">Ampliar <ArrowUpRight size={17}/></button></div>
      {appointments.map((a,i)=><button key={a.id} className="slot" style={{"--order":i}} aria-pressed={selected===i} onClick={()=>choose(i)}>
        <time>{a.time}</time><i>{selected===i&&<motion.b layoutId="cursor" transition={{type:"spring",stiffness:240,damping:24}}/>}</i>
        <span>{a.patient}<small>{a.procedure}</small></span>
      </button>)}
    </aside>
  </section>
}

function Dock({page,setPage}){
  const [open,toggle]=useState(false);
  const extra=navItems.slice(5);
  const link=({id,label,icon:Icon})=><button key={id} aria-current={page===id?"page":undefined}
    onClick={()=>{setPage(id);toggle(false)}}>
    {page===id&&<motion.i layoutId="gold-tab" transition={{type:"spring",damping:25,stiffness:270}}/>}
    <Icon size={19} strokeWidth={1.65}/><span>{label}</span></button>;
  return <nav className="dock" aria-label="Navegação principal">
    {open&&<button aria-label="Fechar menu" className="shade" onClick={()=>toggle(false)}/>}
    <AnimatePresence>{open&&<motion.div className="extra" initial={{rotateX:-38,opacity:0,y:12}} animate={{rotateX:0,opacity:1,y:0}} exit={{opacity:0,y:8}}>{extra.map(link)}</motion.div>}</AnimatePresence>
    <div className="rail">{navItems.slice(0,5).map(link)}
      <button aria-expanded={open} aria-label="Mais opções" className={extra.some(a=>a.id===page)?"highlight":""} onClick={()=>toggle(!open)}>
        {open?<X size={19}/>:<Menu size={19}/>}<span>Mais</span>
      </button>
    </div>
  </nav>
}

function Topbar({ page, setPage, search, setSearch, setModal, notificationsOpen, setNotificationsOpen }) {
  const [finding,find]=useState(false);
  return (
    <header className="mast">
      <button className="signature" onClick={()=>setPage("overview")}><Brand key={page}/></button>
      <div className="almanac"><CalendarDays size={16}/>{dateLabel}</div>
      <div className="topbar-actions">
        <button aria-label="Buscar pacientes" className="icon-button" onClick={()=>{find(!finding);setNotificationsOpen(false)}}><Search size={19}/></button>
        {finding&&<div className="finder"><input autoFocus placeholder="Buscar paciente" value={search} onChange={e=>setSearch(e.target.value)} onKeyDown={e=>{if(["Escape","Enter"].includes(e.key))find(false)}}/><button aria-label="Fechar busca" onClick={()=>find(false)}><X size={18}/></button></div>}
        <div className="notification-wrap">
          <button className="icon-button notification-button" onClick={() => {find(false);setNotificationsOpen(!notificationsOpen)}} aria-label="Notificações"><Bell size={19} /><i /></button>
          <AnimatePresence>
            {notificationsOpen && <motion.div className="notification-popover" initial={{ opacity: 0, y: 8, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }}>
              <div className="popover-head"><strong>Notificações</strong><span>Hoje</span></div>
              <div className="notice"><span className="notice-icon mint"><CalendarCheck size={15} /></span><div><b>Consulta confirmada</b><p>Ana Clara confirmou o horário das 08:30.</p><small>Há 12 minutos</small></div></div>
              <div className="notice"><span className="notice-icon gold"><AlertCircle size={15} /></span><div><b>Estoque baixo</b><p>Resina composta próxima do limite mínimo.</p><small>Há 1 hora</small></div></div>
            </motion.div>}
          </AnimatePresence>
        </div>
        <button aria-label="Nova consulta" className="top-add-button" onClick={() => setModal("appointment")}><Plus size={17} /> Nova consulta</button>
      </div>
    </header>
  );
}

function PageHeading({ kicker, title, description, action, onAction }) {
  return <div className="page-heading"><div><div className="eyebrow">{kicker}</div><h2>{title}</h2><p>{description}</p></div>{action && <button className="primary-button" onClick={onAction}><Plus size={17} />{action}</button>}</div>;
}

function StatCard({ icon: Icon, label, value, change, positive = true, note, accent }) {
  return (
    <motion.div className="stat-card" whileHover={{ y: -4 }} transition={{ duration: .2 }}>
      <div className="stat-top"><span className={`stat-icon ${accent}`}><Icon size={19} /></span><div className="stat-label">{label}</div></div>
      <div className="stat-value">{value}</div>
      <div className="stat-foot"><span className={positive ? "trend-up" : "trend-down"}>{positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}{change}</span><span>{note}</span></div>
    </motion.div>
  );
}

function AppointmentRow({ item }) {
  return (
    <div className="appointment-row">
      <div className="appointment-time"><strong>{item.time}</strong><span className="time-line" /></div>
      <div className={`appointment-avatar ${item.color}`}>{item.patient.split(" ").map(p => p[0]).slice(0, 2).join("")}</div>
      <div className="appointment-info"><strong>{item.patient}</strong><span>{item.procedure} <i>·</i> {item.doctor}</span></div>
      <span className={`status-pill ${item.status === "Confirmada" ? "status-confirmed" : item.status === "Em atendimento" ? "status-progress" : item.status === "Concluída" ? "status-done" : "status-waiting"}`}>{item.status}</span>
      <button className="subtle-icon row-more"><MoreHorizontal size={18} /></button>
    </div>
  );
}

function Dashboard({ setModal, setPage }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div className="page-content" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .28 }}>
      <div className="section-title-row"><div><div className="eyebrow">INDICADORES</div><h3>Resumo do consultório</h3></div><button className="text-button" onClick={() => setPage("reports")}>Ver relatórios <ArrowRight size={15} /></button></div>
      <div className="stats-grid">
        <StatCard icon={CalendarCheck} label="Consultas hoje" value="05" change="+2" note="vs. semana passada" accent="accent-mint" />
        <StatCard icon={Users} label="Pacientes ativos" value="248" change="+8,4%" note="este mês" accent="accent-blue" />
        <StatCard icon={Activity} label="Taxa de ocupação" value="86%" change="+5,2%" note="vs. mês anterior" accent="accent-gold" />
        <StatCard icon={CircleDollarSign} label="Receita no mês" value="R$ 31.200" change="+12,8%" note="vs. novembro" accent="accent-violet" />
      </div>

      <div className="dashboard-grid">
        <section className="panel revenue-panel">
          <div className="panel-heading"><div><div className="eyebrow">DESEMPENHO</div><h3>Visão financeira</h3><p>Acompanhe a evolução do consultório.</p></div><button className="select-button">Últimos 6 meses <ChevronDown size={14} /></button></div>
          <div className="chart-legend"><span><i className="legend-dot revenue-dot" />Receita</span><span><i className="legend-dot expense-dot" />Despesas</span><b>R$ 31.200 <small>em dezembro</small></b></div>
          <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={revenueData} margin={{ top: 12, right: 8, left: -18, bottom: 0 }}><defs><linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#efbc60" stopOpacity={.24} /><stop offset="100%" stopColor="#efbc60" stopOpacity={0} /></linearGradient></defs><CartesianGrid stroke="#353430" vertical={false} /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#bcb6ad", fontSize: 11 }} dy={10} /><YAxis axisLine={false} tickLine={false} tick={{ fill: "#bcb6ad", fontSize: 10 }} tickFormatter={(v) => `${v / 1000}k`} /><Tooltip itemStyle={{color:"#fff"}} formatter={(v) => money(v)} contentStyle={{background:"#1c1b19", border: "1px solid #353430", borderRadius: 12, fontSize: 12, boxShadow: "0 8px 30px #182b3a12" }} /><Area isAnimationActive={!reduceMotion} type="monotone" dataKey="revenue" name="Receita" stroke="#f3c46c" strokeWidth={2.5} fill="url(#revenueFill)" /><Area isAnimationActive={!reduceMotion} type="monotone" dataKey="expenses" name="Despesas" stroke="#b2a797" strokeWidth={2} fill="transparent" /></AreaChart></ResponsiveContainer></div>
        </section>
        <section className="panel weekly-panel">
          <div className="panel-heading"><div><div className="eyebrow">MOVIMENTO</div><h3>Atendimentos da semana</h3><p>Volume de consultas por dia.</p></div><span className="mini-icon"><TrendingUp size={17} /></span></div>
          <div className="weekly-total"><strong>80</strong><span>atendimentos agendados</span></div>
          <div className="weekly-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={weeklyData} margin={{ top: 8, right: 0, left: -28, bottom: 0 }}><CartesianGrid stroke="#353430" vertical={false} /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#bcb6ad", fontSize: 10 }} dy={8} /><YAxis hide /><Tooltip itemStyle={{color:"#fff"}} cursor={{ fill: "#302c25" }} contentStyle={{background:"#1c1b19", border: "1px solid #353430", borderRadius: 10, fontSize: 12 }} /><Bar isAnimationActive={!reduceMotion} name="Consultas" dataKey="value" fill="#edbd68" radius={[5, 5, 0, 0]} maxBarSize={24} /></BarChart></ResponsiveContainer></div>
          <div className="weekly-foot"><span><i className="legend-dot revenue-dot" />Consultas previstas</span><b>+9,6% <ArrowUpRight size={13} /></b></div>
        </section>
      </div>

      <section className="panel appointments-panel">
        <div className="panel-heading"><div><div className="eyebrow">{dateLabel.toUpperCase()}</div><h3>Agenda de hoje</h3><p>Você tem 5 consultas programadas para hoje.</p></div><button className="text-button" onClick={() => setPage("agenda")}>Ver agenda completa <ArrowRight size={15} /></button></div>
        <div className="appointment-list">{appointments.slice(0, 4).map(item => <AppointmentRow key={item.id} item={item} />)}</div>
        <button className="view-all-button" onClick={() => setPage("agenda")}>Ver todas as consultas <ArrowRight size={15} /></button>
      </section>
    </motion.div>
  );
}

function PatientsPage({ search, setModal }) {
  const filtered = patients.filter(p => `${p.name} ${p.id} ${p.phone}`.toLowerCase().includes(search.toLowerCase()));
  return <motion.div className="page-content" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
    <PageHeading kicker="RELACIONAMENTO" title="Pacientes" description="Informações e histórico dos pacientes do consultório." action="Adicionar paciente" onAction={() => setModal("patient")} />
    <div className="stats-grid compact-stats"><StatCard icon={Users} label="Total de pacientes" value="248" change="+8,4%" note="neste mês" accent="accent-blue" /><StatCard icon={UserRound} label="Novos pacientes" value="18" change="+3" note="nos últimos 30 dias" accent="accent-mint" /><StatCard icon={CalendarCheck} label="Retornos pendentes" value="12" change="-2" note="vs. mês anterior" accent="accent-gold" /></div>
    <section className="panel table-panel"><div className="table-toolbar"><div><h3>Todos os pacientes</h3><p>Lista de cadastro e próximos atendimentos.</p></div><div className="table-actions"><button className="outline-button"><Filter size={15} /> Filtros</button><button className="outline-button"><Download size={15} /> Exportar</button></div></div>
      <div className="table-scroll"><table><thead><tr><th>Paciente</th><th>Contato</th><th>Última visita</th><th>Próxima consulta</th><th>Status</th><th></th></tr></thead><tbody>{filtered.map(p => <tr key={p.id}><td><div className="patient-cell"><span className={`patient-avatar ${p.tone}`}>{p.initials}</span><div><b>{p.name}</b><small>{p.id}</small></div></div></td><td><span className="table-main">{p.phone}</span><small className="table-sub">{p.email}</small></td><td>{p.lastVisit}</td><td>{p.nextVisit}</td><td><span className={`status-pill ${p.status === "Ativo" ? "status-confirmed" : "status-progress"}`}>{p.status}</span></td><td><button className="subtle-icon"><MoreHorizontal size={18} /></button></td></tr>)}</tbody></table>{filtered.length === 0 && <div className="empty-state">Nenhum paciente encontrado para essa busca.</div>}</div>
      <div className="table-footer"><span>Mostrando {filtered.length} de 248 pacientes</span><div><button disabled>Anterior</button><button className="page-number">1</button><button>2</button><button>3</button><button>Próxima</button></div></div>
    </section>
  </motion.div>;
}

function dateAt(offset){
  const date=new Date();
  date.setHours(12,0,0,0);
  date.setDate(date.getDate()+offset);
  return date;
}

function CalendarStrip({offset,move,monthly}){
  const date=dateAt(offset);
  const first=monthly ? offset-date.getDate()+1 : offset;
  const monday=first-(dateAt(first).getDay()+6)%7;
  const monthLength=new Date(date.getFullYear(),date.getMonth()+1,0).getDate();
  const days=monthly ? Math.ceil((monthLength+first-monday)/7)*7 : 7;
  const unit=monthly?"mês":"semana";
  function shift(delta){
    if(!monthly)return move(offset+delta*7);
    const next=first+(delta>0?32:-1);
    move(next-dateAt(next).getDate()+1);
  }
  return <div className={monthly?"month-book":"week-book"}>
    <div className="calendar-nav">
      <button aria-label={monthly?"Mês anterior":"Semana anterior"} onClick={()=>shift(-1)}><ChevronLeft size={18}/></button>
      <strong>{date.toLocaleDateString("pt-BR",{month:"long",year:"numeric"})}</strong>
      <button aria-label={monthly?"Próximo mês":"Próxima semana"} onClick={()=>shift(1)}><ChevronRight size={18}/></button>
    </div>
    <div className="dates" aria-label={monthly?"Escolher dia do mês":"Escolher dia da semana"}>
      {["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"].map(d=><span key={d}>{d}</span>)}
      {Array.from({length:days},(_,i)=>{
        const n=monday+i,day=dateAt(n);
        return <button key={n} aria-label={day.toLocaleDateString("pt-BR",{dateStyle:"full"})}
          aria-current={n===0?"date":undefined} aria-pressed={n===offset}
          className={monthly&&day.getMonth()!==date.getMonth()?"adjacent":""} onClick={()=>move(n)}>
          {n===offset&&<motion.i layoutId={unit} transition={{type:"spring",stiffness:310,damping:27}}/>}
          {day.getDate()}
        </button>
      })}
    </div>
  </div>
}

function AgendaPage({select,setPage,offset,move}){
  const date=dateAt(offset);
  const still=useReducedMotion();
  return <section className="page-content diary">
    <aside className="calendar-leaf">
      <div className="eyebrow">Agenda do consultório</div>
      <h1>{date.getDate()} <em>de {date.toLocaleDateString("pt-BR",{month:"long"})}</em></h1>
      <div className="day-caption">
        <span>{date.toLocaleDateString("pt-BR",{weekday:"long"})}</span>
        <button disabled={!offset} onClick={()=>move(0)}>Hoje</button>
      </div>
      <CalendarStrip offset={offset} move={move} monthly/>
      <CalendarStrip offset={offset} move={move} monthly={false}/>
    </aside>
    <div className="day-book">
      <div className="book-title"><h2>Atendimentos</h2><span>{offset===0?appointments.length:0} consultas</span></div>
      <motion.div key={offset} initial={{opacity:0,rotateX:still?0:-14}} animate={{opacity:1,rotateX:0}} transition={{duration:still?0:.32}}>
        {offset===0?["Manhã","Tarde"].map((period,part)=>
          <section key={period} className="shift">
            <h3>{part?<Sun size={16}/>:<Sunrise size={17}/>}{period}</h3>
            {appointments.map((item,i)=>Number(item.time>="12:00")===part&&
              <button className="booking" key={item.id} onClick={()=>{select(i);setPage("records")}}>
                <time>{item.time}</time>
                <span>{item.patient}<small>{item.procedure} · {item.doctor}</small></span>
                <small className={item.status==="Em atendimento"?"current":""}>{item.status}</small><ArrowUpRight size={17}/>
              </button>)}
          </section>):<div className="empty-state">Nenhuma consulta de demonstração neste dia. <button className="text-button" onClick={()=>move(0)}>Voltar para hoje</button></div>}
      </motion.div>
    </div>
  </section>
}

// Fold along the two diagonals of the MF mark. A new route replaces the
// previous animation immediately, even during rapid navigation.
function Passage({page,reverse,children}){
  const still=useReducedMotion();
  const side=reverse?-1:1;
  return <>
    {!still&&<div className="fold" aria-hidden="true" key={"fold-"+page} style={{transform:"scaleX("+side+")"}}>
      <i/><i/><i/>
    </div>}
    <motion.div key={page} className="scene"
      initial={still?false:{opacity:0,rotateY:side*24,z:-290,x:side*94}}
      animate={{opacity:1,rotateY:0,z:0,x:0}}
      transition={{duration:still?0:.66,ease:[.19,.78,.22,1]}}>
      {children}
    </motion.div>
  </>;
}

function RecordsPage({selected,select}) {
  const person=patients[selected];
  return <motion.div className="page-content" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
    <PageHeading kicker="HISTÓRICO CLÍNICO" title="Prontuários" description="Acesse os registros e acompanhe a evolução dos tratamentos." />
    <div className="record-layout"><section className="panel record-list"><div className="panel-heading"><div><h3>Atendimentos recentes</h3><p>Registros de exemplo para a demonstração.</p></div></div>{patients.map((p,i)=>
      <button key={p.id} className="record-item" aria-pressed={selected===i} onClick={()=>select(i)}>
        <span className={`patient-avatar ${p.tone}`}>{p.initials}</span>
        <span className="record-item-info"><b>{p.name}</b><span>{appointments[i].procedure}</span><small>{p.lastVisit}</small></span>
        <ArrowRight size={16}/>
      </button>)}</section>
      <motion.section key={person.id} initial={{opacity:0,rotateY:25}} animate={{opacity:1,rotateY:0}} className="panel record-detail">
        <div className="eyebrow">PRONTUÁRIO · {person.id}</div>
        <h3>{person.name}</h3>
        <p>{person.phone}<br/>{person.email}</p>
        <div className="record-feature"><CalendarDays size={16}/> Última visita · {person.lastVisit}</div>
        <div className="record-feature"><Clock3 size={16}/> {appointments[selected].time} · {appointments[selected].doctor}</div>
        <div className="record-feature"><Stethoscope size={16}/> {appointments[selected].procedure}</div>
        <div className="privacy-note"><ShieldCheck size={16}/> Ficha demonstrativa com dados fictícios.</div>
      </motion.section></div>
  </motion.div>;
}

const treatments = [
  { name: "Implantodontia", count: 42, value: "A partir de R$ 2.500", icon: Stethoscope, tone: "mint", desc: "Planejamento e reabilitação com implantes." },
  { name: "Facetas e lentes", count: 36, value: "A partir de R$ 850", icon: Smile, tone: "gold", desc: "Estética do sorriso e reabilitação oral." },
  { name: "Reabilitação oral", count: 28, value: "Sob avaliação", icon: Activity, tone: "blue", desc: "Recuperação da função e harmonia do sorriso." },
  { name: "Ortodontia", count: 54, value: "A partir de R$ 180/mês", icon: ClipboardList, tone: "violet", desc: "Acompanhamento e alinhamento dentário." },
  { name: "Clareamento", count: 31, value: "A partir de R$ 650", icon: SparkleIcon, tone: "rose", desc: "Protocolos de clareamento supervisionado." },
  { name: "Avaliação", count: 57, value: "Valor configurável", icon: CalendarCheck, tone: "mint", desc: "Primeira consulta e plano individual." }
];
function SparkleIcon({size=20}) { return <span style={{fontSize:size,lineHeight:1}}>✧</span>; }

function TreatmentsPage() {
  return <motion.div className="page-content" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
    <PageHeading kicker="SERVIÇOS CLÍNICOS" title="Tratamentos" description="Organize os procedimentos e acompanhe os tratamentos oferecidos." action="Novo tratamento" />
    <div className="treatment-grid">{treatments.map((t,i)=>{const Icon=t.icon;return <motion.div className="panel treatment-card" key={t.name} whileHover={{y:-4}} transition={{duration:.2}}><div className="treatment-top"><span className={`treatment-icon ${t.tone}`}>{typeof Icon==="function"&&Icon===SparkleIcon?<Icon size={22}/>:<Icon size={20}/>}</span><button className="subtle-icon"><MoreHorizontal size={18}/></button></div><h3>{t.name}</h3><p>{t.desc}</p><div className="treatment-bottom"><div><b>{t.count}</b><small>pacientes em acompanhamento</small></div><strong>{t.value}</strong></div></motion.div>})}</div>
  </motion.div>;
}

function FinancePage() {
  const reduceMotion = useReducedMotion();
  return <motion.div className="page-content" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
    <PageHeading kicker="CONTROLE FINANCEIRO" title="Financeiro" description="Tenha clareza sobre entradas, despesas e resultados." action="Lançar movimentação" />
    <div className="stats-grid"><StatCard icon={Wallet} label="Receita recebida" value="R$ 31.200" change="+12,8%" note="em dezembro" accent="accent-mint"/><StatCard icon={CreditCard} label="Despesas" value="R$ 14.200" change="+4,2%" note="em dezembro" positive={false} accent="accent-gold"/><StatCard icon={CircleDollarSign} label="Resultado" value="R$ 17.000" change="+18,5%" note="em dezembro" accent="accent-blue"/></div>
    <section className="panel finance-chart-panel"><div className="panel-heading"><div><div className="eyebrow">FLUXO FINANCEIRO</div><h3>Receitas x despesas</h3><p>Comparativo mensal dos últimos seis meses.</p></div><button className="outline-button"><Download size={15}/> Exportar</button></div><div className="finance-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={revenueData} barGap={8}><CartesianGrid stroke="#353430" vertical={false}/><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill:"#bcb6ad",fontSize:12}} dy={10}/><YAxis axisLine={false} tickLine={false} tick={{fill:"#bcb6ad",fontSize:11}} tickFormatter={v=>`${v/1000}k`}/><Tooltip itemStyle={{color:"#fff"}} formatter={v=>money(v)} contentStyle={{background:"#1c1b19",border:"1px solid #353430",borderRadius:12,fontSize:12}}/><Bar isAnimationActive={!reduceMotion} dataKey="revenue" name="Receita" fill="#f3c46c" radius={[5,5,0,0]}/><Bar isAnimationActive={!reduceMotion} dataKey="expenses" name="Despesas" fill="#b2a797" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer></div></section>
  </motion.div>;
}

function InventoryPage() {
  const items=[["Resina composta","Materiais restauradores","12 unidades","Baixo","low"],["Luvas descartáveis","Proteção","8 caixas","Normal","ok"],["Anestésico local","Anestesia","24 unidades","Normal","ok"],["Máscaras descartáveis","Proteção","5 caixas","Baixo","low"],["Fio de sutura","Cirúrgico","18 unidades","Normal","ok"]];
  return <motion.div className="page-content" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
    <PageHeading kicker="CONTROLE DE MATERIAIS" title="Estoque" description="Acompanhe os materiais e evite imprevistos na rotina clínica." action="Adicionar item" />
    <div className="stats-grid compact-stats"><StatCard icon={Package} label="Itens cadastrados" value="86" change="+4" note="este mês" accent="accent-blue"/><StatCard icon={AlertCircle} label="Estoque baixo" value="02" change="Atenção" note="itens para repor" positive={false} accent="accent-gold"/><StatCard icon={CheckCircle2} label="Em estoque" value="84" change="97,6%" note="dos itens cadastrados" accent="accent-mint"/></div>
    <section className="panel table-panel"><div className="table-toolbar"><div><h3>Materiais cadastrados</h3><p>Dados ilustrativos para estruturar o controle de estoque.</p></div><button className="outline-button"><Filter size={15}/>Filtrar</button></div><div className="table-scroll"><table><thead><tr><th>Material</th><th>Categoria</th><th>Quantidade</th><th>Situação</th><th></th></tr></thead><tbody>{items.map((it,i)=><tr key={it[0]}><td><div className="inventory-name"><span className="inventory-icon"><Package size={16}/></span><b>{it[0]}</b></div></td><td>{it[1]}</td><td>{it[2]}</td><td><span className={it[4]==="low"?"stock-low":"stock-ok"}><i/>{it[3]}</span></td><td><button className="subtle-icon"><MoreHorizontal size={18}/></button></td></tr>)}</tbody></table></div></section>
  </motion.div>;
}

function ReportsPage() {
  return <motion.div className="page-content" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
    <PageHeading kicker="INTELIGÊNCIA DO NEGÓCIO" title="Relatórios" description="Indicadores para acompanhar a evolução do consultório." />
    <div className="stats-grid"><StatCard icon={CalendarCheck} label="Consultas realizadas" value="186" change="+11,2%" note="este mês" accent="accent-mint"/><StatCard icon={Users} label="Novos pacientes" value="18" change="+3" note="vs. mês anterior" accent="accent-blue"/><StatCard icon={TrendingUp} label="Retorno de pacientes" value="72%" change="+6,1%" note="este trimestre" accent="accent-gold"/></div>
    <div className="report-cards"><div className="panel report-highlight"><div className="eyebrow">INDICADOR EM DESTAQUE</div><h3>O cuidado contínuo faz diferença.</h3><p>O acompanhamento de retornos ajuda a manter os tratamentos no prazo e melhora a experiência dos pacientes.</p><div className="report-progress"><span style={{width:"72%"}}/></div><div className="progress-label"><b>72%</b><span>taxa de retorno</span></div></div><div className="panel report-highlight report-secondary"><div className="eyebrow">PRODUTIVIDADE</div><h3>Agenda bem aproveitada</h3><div className="big-number">86<small>%</small></div><p>Taxa média de ocupação da agenda no período.</p><button className="text-button">Ver detalhes <ArrowRight size={15}/></button></div></div>
  </motion.div>;
}

function SettingsPage() {
  return <motion.div className="page-content" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
    <PageHeading kicker="PERSONALIZAÇÃO" title="Configurações" description="Ajuste as informações e preferências do consultório." />
    <div className="settings-layout"><section className="panel settings-card"><div className="settings-brand"><Monogram /><div><h3>Dr. Marcelo Figueiredo</h3><p>Odontologia · Reabilitação oral · Estética</p></div><button className="outline-button">Editar perfil</button></div><div className="settings-row"><div><b>Dados do consultório</b><span>Nome, endereço, telefone e horários de atendimento.</span></div><ArrowRight size={17}/></div><div className="settings-row"><div><b>Equipe e permissões</b><span>Gerencie os acessos de profissionais e colaboradores.</span></div><ArrowRight size={17}/></div><div className="settings-row"><div><b>Notificações</b><span>Configure lembretes e avisos de consultas.</span></div><ArrowRight size={17}/></div><div className="settings-row"><div><b>Segurança e privacidade</b><span>Controle de acesso e proteção de dados.</span></div><ArrowRight size={17}/></div></section><aside className="panel settings-note"><ShieldCheck size={25}/><h3>Privacidade em primeiro lugar</h3><p>Antes de usar dados reais, conecte autenticação, banco de dados seguro, perfis de acesso e rotinas de backup. Informações clínicas são dados pessoais sensíveis.</p></aside></div>
  </motion.div>;
}

function Modal({ offset, type, onClose, onSuccess }) {
  const isPatient = type === "patient";
  return <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={(e)=>{if(e.target===e.currentTarget)onClose();}}>
    <motion.div className="modal-card" initial={{opacity:0,y:18,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:12,scale:.98}} transition={{duration:.2}}>
      <div className="modal-header"><div><div className="eyebrow">{isPatient?"CADASTRO":"ORGANIZAÇÃO DA AGENDA"}</div><h3>{isPatient?"Adicionar paciente":"Nova consulta"}</h3><p>{isPatient?"Inclua os dados básicos para iniciar o cadastro.":"Preencha as informações para reservar um horário."}</p></div><button className="icon-button" onClick={onClose}><X size={19}/></button></div>
      <form onSubmit={(e)=>{e.preventDefault();onSuccess(isPatient?"Paciente adicionado à lista de demonstração.":"Consulta adicionada à agenda de demonstração.");}}>
        <label className="form-field"><span>{isPatient?"Nome completo":"Paciente"}</span><input required placeholder={isPatient?"Nome do paciente":"Buscar ou informar paciente"}/></label>
        <div className="form-grid"><label className="form-field"><span>{isPatient?"Telefone":"Data"}</span><input required type={isPatient?"tel":"date"} placeholder="(00) 00000-0000" defaultValue={!isPatient?dateAt(offset).toLocaleDateString("sv-SE"):undefined}/><small>{!isPatient?"Selecione o dia da consulta.":""}</small></label><label className="form-field"><span>{isPatient?"E-mail":"Horário"}</span><input required type={isPatient?"email":"time"} placeholder={isPatient?"email@exemplo.com":""} defaultValue={!isPatient?"09:00":undefined}/></label></div>
        {!isPatient&&<><label className="form-field"><span>Procedimento</span><select defaultValue=""><option value="" disabled>Selecione o procedimento</option><option>Avaliação</option><option>Implante dentário</option><option>Facetas e lentes</option><option>Clareamento</option><option>Retorno</option></select></label><label className="form-field"><span>Profissional</span><select defaultValue="Dr. Marcelo"><option>Dr. Marcelo</option><option>Dra. Camila</option></select></label></>}
        <div className="modal-actions"><button type="button" className="outline-button" onClick={onClose}>Cancelar</button><button className="primary-button" type="submit"><Check size={16}/>{isPatient?"Salvar paciente":"Confirmar consulta"}</button></div>
      </form>
    </motion.div>
  </motion.div>;
}

export default function App() {
  const [page, navigate] = useState("overview");
  const [selected,select]=useState(1);
  const [offset,move]=useState(0);
  const [reverse,setReverse]=useState(false);
  function setPage(id){
    if(id!==page){
      const position=key=>navItems.findIndex(item=>item.id===key);
      setReverse(position(id)<position(page));
    }
    if(id==="agenda"&&page==="overview")move(0);
    if(id!=="patients")setSearch("");
    setNotificationsOpen(false);
    navigate(id);
    window.scrollTo(0,0);
  }
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [toast, setToast] = useState("");
  
  const showToast = (message) => { setModal(null); setToast(message); window.setTimeout(()=>setToast(""),3200); };
  const pages = {
    overview: <Studio selected={selected} select={select} setPage={setPage}/>,
    metrics: <Dashboard setModal={setModal} setPage={setPage}/>,
    agenda: <AgendaPage select={select} setPage={setPage} offset={offset} move={move}/>,
    patients: <PatientsPage search={search} setModal={setModal}/>,
    records: <RecordsPage selected={selected} select={select}/>,
    treatments: <TreatmentsPage/>,
    finance: <FinancePage/>,
    inventory: <InventoryPage/>,
    reports: <ReportsPage/>,
    settings: <SettingsPage/>
  };
  return <div className="app-shell">
    <Topbar page={page} setPage={setPage} search={search} setSearch={value=>{setSearch(value);setPage("patients")}} setModal={setModal} notificationsOpen={notificationsOpen} setNotificationsOpen={setNotificationsOpen}/>
    <main className={page==="agenda"?"theatre reading":"theatre"}>
      <Passage page={page} reverse={reverse}>{pages[page]}</Passage>
    </main>
    <Dock page={page} setPage={setPage}/>
    <div className="demo">Demonstração · Dados fictícios</div>
    <AnimatePresence>{modal&&<Modal offset={page==="agenda"?offset:0} type={modal} onClose={()=>setModal(null)} onSuccess={showToast}/>}</AnimatePresence>
    <AnimatePresence>{toast&&<motion.div className="toast" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} exit={{opacity:0,y:10}}><CheckCircle2 size={18}/>{toast}</motion.div>}</AnimatePresence>
  </div>;
}
