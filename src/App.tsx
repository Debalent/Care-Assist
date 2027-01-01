import { useEffect, useMemo, useState, type ReactNode } from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import { api, type Customer, type Reference, type Template } from "./api";
import { load, save } from "./state/localStore";

const nav = [["/", "Call Workspace"], ["/customers", "Customer Search"], ["/templates", "Call Templates"], ["/reference", "Reference Library"]];

function Button({ appearance, icon, size: _size, children, ...props }: { appearance?: string; icon?: ReactNode; size?: string; children?: ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`button ${appearance === "primary" ? "primary" : ""}`} {...props}>{icon}{children}</button>;
}
function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="field"><span>{label}</span>{children}</label>;
}
function Select({ value, onChange, children }: { value?: string; onChange?: (event: unknown, data: { value: string }) => void; children?: ReactNode }) {
  return <select value={value} onChange={(event) => onChange?.(undefined, { value: event.currentTarget.value })}>{children}</select>;
}
function Option({ children }: { children?: ReactNode }) {
  return <option>{children}</option>;
}
function Textarea({ value, onChange }: { value?: string; onChange?: (event: unknown, data: { value: string }) => void }) {
  return <textarea value={value} onChange={(event) => onChange?.(undefined, { value: event.currentTarget.value })} />;
}
function Input({ value, onChange, contentBefore }: { value?: string; onChange?: (event: unknown, data: { value: string }) => void; contentBefore?: ReactNode }) {
  return <div className="input-wrap">{contentBefore}<input value={value} onChange={(event) => onChange?.(undefined, { value: event.currentTarget.value })} /></div>;
}
const ClipboardRegular = () => <span aria-hidden="true">📋</span>;
const PersonRegular = () => <span aria-hidden="true">👤</span>;
const SearchRegular = () => <span aria-hidden="true">⌕</span>;

function useLiveData<T>(loader: () => Promise<T[]>) {
  const [data, setData] = useState<T[]>([]);
  const [error, setError] = useState("");
  useEffect(() => {
    loader().then(setData).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Live API request failed"));
  }, [loader]);
  return { data, error };
}

function Shell() {
  return <div className="app-shell">
    <header className="topbar"><div className="brand">Care Assist</div><nav className="nav">
      {nav.map(([to, label]) => <NavLink key={to} to={to} className={({isActive}) => isActive ? "active" : ""}>{label}</NavLink>)}
    </nav><span className="badge">Live API</span></header>
    <Routes>
      <Route path="/" element={<Workspace />} />
      <Route path="/customers" element={<Customers />} />
      <Route path="/templates" element={<Templates />} />
      <Route path="/reference" element={<Reference />} />
    </Routes>
  </div>;
}

function Workspace() {
  const { data: customers, error } = useLiveData<Customer>(api.customers);
  const [customer,setCustomer] = useState(load("care-current-customer",""));
  const [stage,setStage] = useState(load("care-stage","Verify account"));
  const [note,setNote] = useState(load("care-note",""));
  const [copied,setCopied] = useState(false);
  useEffect(() => {
    if (!customer && customers.length) setCustomer(customers[0].name);
  }, [customer, customers]);
  const persist = (key:string,value:string) => save(key,value);
  const handoff = `${customer} · ${stage}\n${note}`;
  const copy = async () => { await navigator.clipboard.writeText(handoff); setCopied(true); setTimeout(()=>setCopied(false),1400); };
  return <main className="page"><h1 className="page-title">Call Workspace</h1><p className="subtitle">Start or resume a call using live customer records.</p>
    {error && <div className="notice">{error}</div>}
    <div className="grid"><section className="panel stack">
      <Field label="Customer"><Select value={customer} onChange={(_,d)=>{setCustomer(d.value);persist("care-current-customer",d.value);}}>{customers.map(c=><Option key={c.id}>{c.name}</Option>)}</Select></Field>
      <Field label="Call stage"><Select value={stage} onChange={(_,d)=>{setStage(d.value);persist("care-stage",d.value);}}>{["Verify account","Explain options","Confirm documents","Close call"].map(s=><Option key={s}>{s}</Option>)}</Select></Field>
      <Field label="Call note"><Textarea value={note} onChange={(_,d)=>{setNote(d.value);persist("care-note",d.value);}} /></Field>
      <div className="row"><Button appearance="primary" icon={<ClipboardRegular />} onClick={copy}>{copied ? "Copied" : "Copy handoff"}</Button><Button onClick={()=>{setNote("");persist("care-note","");}}>Clear note</Button></div>
    </section><aside className="panel stack"><h2>Current call</h2><div><span className="muted">Customer</span><h3>{customer || "No live customers"}</h3></div><div><span className="muted">Stage</span><h3>{stage}</h3></div><div><span className="muted">Handoff preview</span><pre>{handoff}</pre></div></aside></div>
  </main>;
}

function Customers() {
  const { data: customers, error } = useLiveData<Customer>(api.customers);
  const [query,setQuery]=useState("");
  const filtered=useMemo(()=>customers.filter(c=>`${c.name} ${c.account} ${c.neighborhood}`.toLowerCase().includes(query.toLowerCase())),[query, customers]);
  return <main className="page"><h1 className="page-title">Customer Search</h1><p className="subtitle">Find a live customer and open a customer-specific call context.</p>
    {error && <div className="notice">{error}</div>}
    <div className="panel stack"><Field label="Search customers"><Input contentBefore={<SearchRegular />} value={query} onChange={(_,d)=>setQuery(d.value)} /></Field>
    {filtered.length ? <table className="table"><thead><tr><th>Customer</th><th>Account</th><th>Neighborhood</th><th>Last interaction</th><th></th></tr></thead><tbody>{filtered.map(c=><tr key={c.id}><td><PersonRegular /> {c.name}</td><td>{c.account}</td><td>{c.neighborhood}</td><td>{c.last}</td><td><Button size="small" onClick={()=>{save("care-current-customer",c.name);window.location.assign("/");}}>Open call</Button></td></tr>)}</tbody></table>:<div className="empty">{error ? "Live customer request failed." : "No live customers match."}</div>}
    </div></main>;
}

function Templates() {
  const { data: templates, error } = useLiveData<Template>(api.templates);
  const [selected,setSelected]=useState<Template | undefined>();
  const [body,setBody]=useState("");
  useEffect(() => {
    if (!selected && templates.length) {
      setSelected(templates[0]);
      setBody(load(`care-template-body-${templates[0].id}`, templates[0].body));
    }
  }, [selected, templates]);
  return <main className="page"><h1 className="page-title">Call Templates</h1><p className="subtitle">Select and edit reusable call-specific templates.</p>
    {error && <div className="notice">{error}</div>}
    <div className="grid">
    <section className="panel stack">{templates.map(t=><Button key={t.id} appearance={selected?.id===t.id?"primary":"secondary"} onClick={()=>{setSelected(t);setBody(load(`care-template-body-${t.id}`,t.body));}}>{t.name}<span className="muted">{t.use}</span></Button>)}</section>
    <section className="panel stack">{selected ? <><h2>{selected.name}</h2><span className="badge">{selected.status}</span><Field label="Template text"><Textarea value={body} onChange={(_,d)=>{setBody(d.value);save(`care-template-body-${selected.id}`,d.value);}} /></Field><Button appearance="primary" onClick={()=>save(`care-template-body-${selected.id}`,body)}>Save browser copy</Button></> : <div className="empty">No live templates.</div>}</section>
  </div></main>;
}

function Reference() {
  const { data: references, error } = useLiveData<Reference>(api.references);
  const [tab,setTab]=useState("All");
  const rows=tab==="All"?references:references.filter(r=>r.topic.toLowerCase().includes(tab.toLowerCase()));
  return <main className="page"><h1 className="page-title">Reference Library</h1><p className="subtitle">Live reference records.</p>
    {error && <div className="notice">{error}</div>}
    <div className="tabs">{["All","water","parking","permit"].map(value=><button key={value} className={tab===value?"active":""} onClick={()=>setTab(value)}>{value}</button>)}</div>
    <div className="panel">{rows.length?<table className="table"><thead><tr><th>Topic</th><th>Value</th><th>Source status</th><th>Review status</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>{r.topic}</td><td>{r.value}</td><td>{r.source}</td><td>{r.review}</td></tr>)}</tbody></table>:<div className="empty">{error ? "Live reference request failed." : "No live reference records."}</div>}</div>
  </main>;
}

export default Shell;
