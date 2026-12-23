import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity, AlertCircle, ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3,
  Bell, CalendarCheck, CalendarDays, Check, CheckCircle2, ChevronDown,
  CircleDollarSign, Clock3, CreditCard, Download, Eye, FilePlus2, Filter,
  LayoutDashboard, Mail, MapPin, Menu, MoreHorizontal, Package, Phone, Plus,
  Search, Settings, ShieldCheck, Smile, Stethoscope, TrendingUp, Users, Wallet,
  X, ClipboardList, UserRound, LogOut
} from "lucide-react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer,
  Tooltip, XAxis, YAxis
} from "recharts";
import AuthScreen from "./AuthScreen";
import { supabase, isSupabaseConfigured } from "./lib/supabase";

const navItems = [
  { id: "overview", label: "Visão geral", icon: LayoutDashboard, section: "PRINCIPAL" },
  { id: "agenda", label: "Agenda", icon: CalendarDays },
  { id: "patients", label: "Pacientes", icon: Users },
  { id: "records", label: "Prontuários", icon: ClipboardList, section: "ATENDIMENTO" },
  { id: "treatments", label: "Tratamentos", icon: Smile },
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
      <div className="brand-mark"><span>MF</span><i /></div>
      <div className="brand-copy"><strong>MARCELO FIGUEIREDO</strong><small>ODONTOLOGIA</small></div>
    </div>
  );
}

function Sidebar({ page, setPage, mobileOpen, setMobileOpen, onLogout }) {
  return (
    <>
      {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Fechar menu" />}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-top"><Brand /><button className="icon-button sidebar-close" onClick={() => setMobileOpen(false)}><X size={18} /></button></div>
        <div className="clinic-chip"><span className="online-dot" /><span>Consultório principal</span><ChevronDown size={14} /></div>
        <nav className="nav-list">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.id}>
                {item.section && <div className="nav-section">{item.section}</div>}
                <button className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => { setPage(item.id); setMobileOpen(false); }}>
                  <Icon size={18} strokeWidth={1.8} /><span>{item.label}</span>
                  {item.id === "agenda" && <em className="nav-count">5</em>}
                </button>
              </div>
            );
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="support-card">
            <div className="support-icon"><ShieldCheck size={17} /></div>
            <strong>Seu consultório, organizado.</strong>
            <p>Gestão simples para cuidar melhor de cada paciente.</p>
            <button onClick={() => setPage("settings")}>Central de ajuda <ArrowRight size={14} /></button>
          </div>
          <div className="profile-mini">
            <div className="avatar avatar-doctor">MF</div>
            <div><strong>Dr. Marcelo</strong><small>Administrador</small></div>
            <button className="sidebar-logout" onClick={onLogout} aria-label="Sair do sistema" title="Sair"><LogOut size={17}/></button>
          </div>
        </div>
      </aside>
    </>
  );
}

function Topbar({ title, search, setSearch, setModal, setMobileOpen, notificationsOpen, setNotificationsOpen }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)}><Menu size={20} /></button>
        <div><div className="eyebrow">ESPAÇO DE GESTÃO</div><h1>{title}</h1></div>
      </div>
      <div className="topbar-actions">
        <label className="search-box"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar paciente, consulta..." /><kbd>⌘ K</kbd></label>
        <div className="notification-wrap">
          <button className="icon-button notification-button" onClick={() => setNotificationsOpen(!notificationsOpen)} aria-label="Notificações"><Bell size={19} /><i /></button>
          <AnimatePresence>
            {notificationsOpen && <motion.div className="notification-popover" initial={{ opacity: 0, y: 8, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }}>
              <div className="popover-head"><strong>Notificações</strong><span>Hoje</span></div>
              <div className="notice"><span className="notice-icon mint"><CalendarCheck size={15} /></span><div><b>Consulta confirmada</b><p>Ana Clara confirmou o horário das 08:30.</p><small>Há 12 minutos</small></div></div>
              <div className="notice"><span className="notice-icon gold"><AlertCircle size={15} /></span><div><b>Estoque baixo</b><p>Resina composta próxima do limite mínimo.</p><small>Há 1 hora</small></div></div>
            </motion.div>}
          </AnimatePresence>
        </div>
        <button className="top-add-button" onClick={() => setModal("appointment")}><Plus size={17} /> Nova consulta</button>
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
      <div className="stat-top"><span className={`stat-icon ${accent}`}><Icon size={19} /></span><button className="subtle-icon"><MoreHorizontal size={18} /></button></div>
      <div className="stat-label">{label}</div>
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
  return (
    <motion.div className="page-content" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .28 }}>
      <div className="welcome-banner">
        <div className="welcome-copy"><span className="welcome-tag"><span /> PAINEL DO CONSULTÓRIO</span><h2>Olá, Dr. Marcelo <span>✦</span></h2><p>Uma visão clara do seu dia para você focar no que realmente importa: seus pacientes.</p><div className="welcome-date"><CalendarDays size={15} />{dateLabel}</div></div>
        <div className="welcome-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="tooth-mark"><Smile size={78} strokeWidth={1.1} /></div><span className="art-spark spark-one">✦</span><span className="art-spark spark-two">✧</span></div>
        <div className="welcome-watermark">MF</div>
      </div>

      <div className="section-title-row"><div><div className="eyebrow">RESUMO DO MÊS</div><h3>Seu consultório em números</h3></div><button className="text-button" onClick={() => setPage("reports")}>Ver relatórios <ArrowRight size={15} /></button></div>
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
          <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={revenueData} margin={{ top: 12, right: 8, left: -18, bottom: 0 }}><defs><linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#77aaa5" stopOpacity={.24} /><stop offset="100%" stopColor="#77aaa5" stopOpacity={0} /></linearGradient></defs><CartesianGrid stroke="#edf0f2" vertical={false} /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#98a2ad", fontSize: 11 }} dy={10} /><YAxis axisLine={false} tickLine={false} tick={{ fill: "#98a2ad", fontSize: 10 }} tickFormatter={(v) => `${v / 1000}k`} /><Tooltip formatter={(v) => money(v)} contentStyle={{ border: "1px solid #edf0f2", borderRadius: 12, fontSize: 12, boxShadow: "0 8px 30px #182b3a12" }} /><Area type="monotone" dataKey="revenue" stroke="#6c9f9a" strokeWidth={2.5} fill="url(#revenueFill)" /><Area type="monotone" dataKey="expenses" stroke="#c8b18e" strokeWidth={2} fill="transparent" /></AreaChart></ResponsiveContainer></div>
        </section>
        <section className="panel weekly-panel">
          <div className="panel-heading"><div><div className="eyebrow">MOVIMENTO</div><h3>Atendimentos da semana</h3><p>Volume de consultas por dia.</p></div><span className="mini-icon"><TrendingUp size={17} /></span></div>
          <div className="weekly-total"><strong>80</strong><span>atendimentos agendados</span></div>
          <div className="weekly-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={weeklyData} margin={{ top: 8, right: 0, left: -28, bottom: 0 }}><CartesianGrid stroke="#edf0f2" vertical={false} /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#98a2ad", fontSize: 10 }} dy={8} /><YAxis hide /><Tooltip cursor={{ fill: "#f5f7f8" }} contentStyle={{ border: "1px solid #edf0f2", borderRadius: 10, fontSize: 12 }} /><Bar dataKey="value" fill="#8ab7b1" radius={[5, 5, 0, 0]} maxBarSize={24} /></BarChart></ResponsiveContainer></div>
          <div className="weekly-foot"><span><i className="legend-dot revenue-dot" />Consultas previstas</span><b>+9,6% <ArrowUpRight size={13} /></b></div>
        </section>
      </div>

      <section className="panel appointments-panel">
        <div className="panel-heading"><div><div className="eyebrow">14 DE DEZEMBRO</div><h3>Agenda de hoje</h3><p>Você tem 5 consultas programadas para hoje.</p></div><button className="text-button" onClick={() => setPage("agenda")}>Ver agenda completa <ArrowRight size={15} /></button></div>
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

function AgendaPage({ setModal }) {
  return <motion.div className="page-content" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
    <PageHeading kicker="ORGANIZAÇÃO" title="Agenda" description="Acompanhe os horários e organize os atendimentos." action="Nova consulta" onAction={() => setModal("appointment")} />
    <div className="agenda-toolbar"><div className="date-switch"><button>‹</button><strong>14 — 19 de dezembro, 2026</strong><button>›</button></div><div className="agenda-filters"><button className="outline-button"><Filter size={15} /> Filtrar</button><button className="select-button">Semana <ChevronDown size={14} /></button></div></div>
    <section className="panel calendar-panel"><div className="calendar-days">{["SEG 14","TER 15","QUA 16","QUI 17","SEX 18","SÁB 19"].map((d,i)=><div className={i===0?"calendar-day today":"calendar-day"} key={d}><span>{d.split(" ")[0]}</span><b>{d.split(" ")[1]}</b>{i===0&&<small>HOJE</small>}</div>)}</div><div className="calendar-body"><div className="time-column">{["08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00"].map(t=><span key={t}>{t}</span>)}</div><div className="calendar-slots">{appointments.map((a,i)=><div className={`calendar-event event-${a.color}`} style={{top:`${i*90+10}px`,left:`${i%3*31+2}%`}} key={a.id}><b>{a.time} · {a.patient}</b><span>{a.procedure}</span></div>)}<div className="calendar-empty-note">Clique em “Nova consulta” para adicionar um horário.</div></div></div></section>
  </motion.div>;
}

function RecordsPage() {
  return <motion.div className="page-content" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
    <PageHeading kicker="HISTÓRICO CLÍNICO" title="Prontuários" description="Acesse os registros e acompanhe a evolução dos tratamentos." />
    <div className="record-layout"><section className="panel record-list"><div className="panel-heading"><div><h3>Atendimentos recentes</h3><p>Registros de exemplo para a demonstração.</p></div><button className="outline-button"><Filter size={15}/>Filtrar</button></div>{patients.slice(0,4).map((p,i)=><div className="record-item" key={p.id}><span className={`patient-avatar ${p.tone}`}>{p.initials}</span><div className="record-item-info"><b>{p.name}</b><span>{["Avaliação estética","Implante dentário","Facetas em resina","Manutenção ortodôntica"][i]}</span><small>{p.lastVisit}</small></div><button className="outline-button small-button"><Eye size={14}/> Abrir</button></div>)}</section><section className="panel record-detail"><div className="record-detail-icon"><ClipboardList size={23}/></div><div className="eyebrow">PRONTUÁRIO DIGITAL</div><h3>Histórico em um só lugar</h3><p>Registre avaliações, procedimentos, evolução clínica e orientações de cada paciente.</p><div className="record-feature"><CheckCircle2 size={16}/> Histórico de consultas</div><div className="record-feature"><CheckCircle2 size={16}/> Plano de tratamento</div><div className="record-feature"><CheckCircle2 size={16}/> Anexos e documentos</div><div className="privacy-note"><ShieldCheck size={16}/> Dados clínicos exigem acesso protegido e armazenamento seguro.</div></section></div>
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
  return <motion.div className="page-content" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
    <PageHeading kicker="CONTROLE FINANCEIRO" title="Financeiro" description="Tenha clareza sobre entradas, despesas e resultados." action="Lançar movimentação" />
    <div className="stats-grid"><StatCard icon={Wallet} label="Receita recebida" value="R$ 31.200" change="+12,8%" note="em dezembro" accent="accent-mint"/><StatCard icon={CreditCard} label="Despesas" value="R$ 14.200" change="+4,2%" note="em dezembro" positive={false} accent="accent-gold"/><StatCard icon={CircleDollarSign} label="Resultado" value="R$ 17.000" change="+18,5%" note="em dezembro" accent="accent-blue"/></div>
    <section className="panel finance-chart-panel"><div className="panel-heading"><div><div className="eyebrow">FLUXO FINANCEIRO</div><h3>Receitas x despesas</h3><p>Comparativo mensal dos últimos seis meses.</p></div><button className="outline-button"><Download size={15}/> Exportar</button></div><div className="finance-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={revenueData} barGap={8}><CartesianGrid stroke="#edf0f2" vertical={false}/><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill:"#98a2ad",fontSize:12}} dy={10}/><YAxis axisLine={false} tickLine={false} tick={{fill:"#98a2ad",fontSize:11}} tickFormatter={v=>`${v/1000}k`}/><Tooltip formatter={v=>money(v)} contentStyle={{border:"1px solid #edf0f2",borderRadius:12,fontSize:12}}/><Bar dataKey="revenue" name="Receita" fill="#78a9a3" radius={[5,5,0,0]}/><Bar dataKey="expenses" name="Despesas" fill="#d8c5a8" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer></div></section>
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
    <div className="settings-layout"><section className="panel settings-card"><div className="settings-brand"><div className="brand-mark large"><span>MF</span><i/></div><div><h3>Dr. Marcelo Figueiredo</h3><p>Odontologia · Reabilitação oral · Estética</p></div><button className="outline-button">Editar perfil</button></div><div className="settings-row"><div><b>Dados do consultório</b><span>Nome, endereço, telefone e horários de atendimento.</span></div><ArrowRight size={17}/></div><div className="settings-row"><div><b>Equipe e permissões</b><span>Gerencie os acessos de profissionais e colaboradores.</span></div><ArrowRight size={17}/></div><div className="settings-row"><div><b>Notificações</b><span>Configure lembretes e avisos de consultas.</span></div><ArrowRight size={17}/></div><div className="settings-row"><div><b>Segurança e privacidade</b><span>Controle de acesso e proteção de dados.</span></div><ArrowRight size={17}/></div></section><aside className="panel settings-note"><ShieldCheck size={25}/><h3>Privacidade em primeiro lugar</h3><p>Antes de usar dados reais, conecte autenticação, banco de dados seguro, perfis de acesso e rotinas de backup. Informações clínicas são dados pessoais sensíveis.</p></aside></div>
  </motion.div>;
}

function Modal({ type, onClose, onSuccess }) {
  const isPatient = type === "patient";
  return <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={(e)=>{if(e.target===e.currentTarget)onClose();}}>
    <motion.div className="modal-card" initial={{opacity:0,y:18,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:12,scale:.98}} transition={{duration:.2}}>
      <div className="modal-header"><div><div className="eyebrow">{isPatient?"CADASTRO":"ORGANIZAÇÃO DA AGENDA"}</div><h3>{isPatient?"Adicionar paciente":"Nova consulta"}</h3><p>{isPatient?"Inclua os dados básicos para iniciar o cadastro.":"Preencha as informações para reservar um horário."}</p></div><button className="icon-button" onClick={onClose}><X size={19}/></button></div>
      <form onSubmit={(e)=>{e.preventDefault();onSuccess(isPatient?"Paciente adicionado à lista de demonstração.":"Consulta adicionada à agenda de demonstração.");}}>
        <label className="form-field"><span>{isPatient?"Nome completo":"Paciente"}</span><input required placeholder={isPatient?"Nome do paciente":"Buscar ou informar paciente"}/></label>
        <div className="form-grid"><label className="form-field"><span>{isPatient?"Telefone":"Data"}</span><input required type={isPatient?"tel":"date"} placeholder="(00) 00000-0000" defaultValue={!isPatient?"2026-12-15":undefined}/><small>{!isPatient?"Selecione o dia da consulta.":""}</small></label><label className="form-field"><span>{isPatient?"E-mail":"Horário"}</span><input required type={isPatient?"email":"time"} placeholder={isPatient?"email@exemplo.com":""} defaultValue={!isPatient?"09:00":undefined}/></label></div>
        {!isPatient&&<><label className="form-field"><span>Procedimento</span><select defaultValue=""><option value="" disabled>Selecione o procedimento</option><option>Avaliação</option><option>Implante dentário</option><option>Facetas e lentes</option><option>Clareamento</option><option>Retorno</option></select></label><label className="form-field"><span>Profissional</span><select defaultValue="Dr. Marcelo"><option>Dr. Marcelo</option><option>Dra. Camila</option></select></label></>}
        <div className="modal-actions"><button type="button" className="outline-button" onClick={onClose}>Cancelar</button><button className="primary-button" type="submit"><Check size={16}/>{isPatient?"Salvar paciente":"Confirmar consulta"}</button></div>
      </form>
    </motion.div>
  </motion.div>;
}

export default function App() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [page, setPage] = useState("overview");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [toast, setToast] = useState("");
  const title = useMemo(() => navItems.find(n=>n.id===page)?.label || "Visão geral", [page]);
  useEffect(() => {
    if (!isSupabaseConfigured) { setAuthLoading(false); return; }
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setAuthLoading(false); });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => { setSession(nextSession); setAuthLoading(false); });
    return () => subscription.unsubscribe();
  }, []);
  if (authLoading) return <div className="auth-loading">Carregando acesso seguro...</div>;
  if (!session) return <AuthScreen />;
  const showToast = (message) => { setModal(null); setToast(message); window.setTimeout(()=>setToast(""),3200); };
  const pages = {
    overview: <Dashboard setModal={setModal} setPage={setPage}/>,
    agenda: <AgendaPage setModal={setModal}/>,
    patients: <PatientsPage search={search} setModal={setModal}/>,
    records: <RecordsPage/>,
    treatments: <TreatmentsPage/>,
    finance: <FinancePage/>,
    inventory: <InventoryPage/>,
    reports: <ReportsPage/>,
    settings: <SettingsPage/>
  };
  return <div className="app-shell">
    <Sidebar page={page} setPage={setPage} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} onLogout={() => supabase.auth.signOut()}/>
    <main className="main-area">
      <Topbar title={title} search={search} setSearch={setSearch} setModal={setModal} setMobileOpen={setMobileOpen} notificationsOpen={notificationsOpen} setNotificationsOpen={setNotificationsOpen}/>
      <AnimatePresence mode="wait">{pages[page]}</AnimatePresence>
      <footer className="app-footer"><span>© 2026 Marcelo Figueiredo Odontologia</span><span><i/> Ambiente demonstrativo · Dados fictícios</span></footer>
    </main>
    <AnimatePresence>{modal&&<Modal type={modal} onClose={()=>setModal(null)} onSuccess={showToast}/>}</AnimatePresence>
    <AnimatePresence>{toast&&<motion.div className="toast" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} exit={{opacity:0,y:10}}><CheckCircle2 size={18}/>{toast}</motion.div>}</AnimatePresence>
  </div>;
}