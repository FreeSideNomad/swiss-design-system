(() => {
/* Data engineering console — Swiss International Typographic Style.
   Shell + four screens (Monitoring, Warehouse, Pipelines, Run detail).
   Heavy use of the fixed-width face for every value. */
const {
  SwissLogo, Icon, IconButton, Button, Input, Card, Tabs, Badge,
  DataTable, PipelineStatus, FreshnessBadge, Stat, Sparkline,
  ProgressMeter, StatusPill, DeltaIndicator, CurrencyValue, Divider,
} = window.SWISSDesignSystem_06a3a3;

/* --------------------------------------------------------------- data */
const TABLES = [
  { id:1, name:'fct_payments',       schema:'core',    rows:48210293, size:12.4, owner:'treasury',  fresh:4,   state:'success' },
  { id:2, name:'dim_customer',       schema:'core',    rows:2841192,  size:1.1,  owner:'crm',       fresh:9,   state:'success' },
  { id:3, name:'stg_transactions',   schema:'staging', rows:91238471, size:31.8, owner:'ingest',    fresh:2,   state:'running' },
  { id:4, name:'fct_ledger_entries', schema:'core',    rows:184920377, size:64.2, owner:'treasury', fresh:1, state:'success' },
  { id:5, name:'mart_fx_positions',  schema:'marts',   rows:412083,   size:0.4,  owner:'treasury',  fresh:95,  state:'failed' },
  { id:6, name:'stg_kyc_events',     schema:'staging', rows:12894410, size:5.6,  owner:'risk',      fresh:1440,state:'skipped' },
];

const PIPELINES = [
  { id:'p1', name:'payments_daily',      schedule:'0 5 * * *',  last:'2m 14s',  state:'success', when:'05:02', freq:'Daily', owner:'ingest' },
  { id:'p2', name:'ledger_close',        schedule:'0 */2 * * *',last:'8m 41s',  state:'running', when:'now',   freq:'2-hourly', owner:'treasury' },
  { id:'p3', name:'fx_positions_hourly', schedule:'0 * * * *',  last:'52s',     state:'failed',  when:'06:00', freq:'Hourly', owner:'treasury' },
  { id:'p4', name:'kyc_stream_compact',  schedule:'@daily',     last:'—',       state:'queued',  when:'—',     freq:'Daily', owner:'risk' },
  { id:'p5', name:'customer_dim_scd2',   schedule:'0 4 * * *',  last:'3m 08s',  state:'success', when:'04:03', freq:'Daily', owner:'crm' },
];

const TASKS = [
  { id:1, task:'extract.postgres.payments', state:'success', dur:'41s',    rows:'48.2M' },
  { id:2, task:'validate.schema',            state:'success', dur:'6s',     rows:'—' },
  { id:3, task:'transform.dedupe',           state:'success', dur:'1m 02s', rows:'48.2M' },
  { id:4, task:'transform.enrich_fx',        state:'running', dur:'28s',    rows:'12.9M' },
  { id:5, task:'load.warehouse.fct_payments',state:'queued',  dur:'—',      rows:'—' },
  { id:6, task:'test.dbt.not_null',          state:'queued',  dur:'—',      rows:'—' },
];

const NAV = [
  { id:'monitoring', label:'Monitoring', icon:'activity' },
  { id:'warehouse',  label:'Warehouse',  icon:'database' },
  { id:'pipelines',  label:'Pipelines',  icon:'git-branch' },
  { id:'lineage',    label:'Lineage',    icon:'workflow' },
  { id:'query',      label:'Query',      icon:'terminal' },
];

/* ------------------------------------------------------------ sidebar */
function Sidebar({ screen, setScreen }) {
  return (
    <aside style={{ width: 232, flex:'none', background:'var(--neutral-900)', display:'flex', flexDirection:'column', height:'100%' }}>
      <div style={{ padding:'22px 20px', borderBottom:'1px solid rgba(255,255,255,0.1)' }}>
        <SwissLogo variant="lockup" word="DELTA" height={26} tone="inverse" />
      </div>
      <nav style={{ padding:12, display:'flex', flexDirection:'column', gap:2, flex:1 }}>
        {NAV.map((n) => {
          const active = screen === n.id || (screen === 'run' && n.id === 'pipelines');
          return (
            <button key={n.id} onClick={() => setScreen(n.id)}
              style={{ display:'flex', alignItems:'center', gap:11, padding:'10px 12px', border:'none', cursor:'pointer',
                background: active ? 'rgba(255,255,255,0.08)' : 'transparent',
                color: active ? '#fff' : 'rgba(255,255,255,0.62)',
                borderRadius:'var(--radius-md)', font:'var(--fw-medium) var(--fs-body-s)/1 var(--font-sans)', textAlign:'left',
                borderLeft: active ? '2px solid var(--brand)' : '2px solid transparent', paddingLeft:12 }}>
              <Icon name={n.icon} size={18} />{n.label}
            </button>
          );
        })}
      </nav>
      <div style={{ padding:16, borderTop:'1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, color:'rgba(255,255,255,0.7)' }}>
          <span style={{ width:7, height:7, borderRadius:'50%', background:'var(--green-500)' }} />
          <span style={{ font:'400 11px/1.3 var(--font-mono)' }}>cluster: eu-central-1</span>
        </div>
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------- topbar */
function TopBar({ title, subtitle }) {
  return (
    <header style={{ height:68, flex:'none', display:'flex', alignItems:'center', gap:20, padding:'0 28px', borderBottom:'1px solid var(--border-subtle)', background:'var(--surface-card)' }}>
      <div style={{ flex:1 }}>
        <h1 style={{ margin:0, font:'900 22px/1 var(--font-sans)', letterSpacing:'-0.02em', color:'var(--text-strong)' }}>{title}</h1>
        {subtitle && <div style={{ font:'400 12px/1.3 var(--font-mono)', color:'var(--text-muted)', marginTop:4 }}>{subtitle}</div>}
      </div>
      <div style={{ width:240 }}>
        <Input placeholder="Search tables, models…" icon={<Icon name="search" size={17} />} inputStyle={{ fontSize:'var(--fs-body-s)', fontFamily:'var(--font-mono)' }} />
      </div>
      <IconButton name="refresh-cw" label="Refresh" variant="outline" />
    </header>
  );
}

/* -------------------------------------------------------- monitoring */
function Monitoring({ openRun }) {
  return (
    <div style={{ padding:28, display:'flex', flexDirection:'column', gap:24, maxWidth:1180 }}>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16 }}>
        <Stat label="Rows processed (24h)" value="1.42" unit="B" delta={5.2} trend={[6,7,6.5,8,8.2,9,9.4]} />
        <Stat label="Pipeline SLA" value="99.4" unit="%" delta={0.3} trend={[97,98,98,99,99,99,99]} />
        <Stat label="Warehouse spend" value={<CurrencyValue amount={4820} currency="$" size="md" />} delta={-8.2} invertDelta trend={[9,8,8,7,7,6,6]} trendColor="var(--green-500)" caption="↓ month to date" />
        <Stat label="Failed runs (24h)" value="2" delta={-1} invertDelta trend={[4,3,3,2,3,2,2]} trendColor="var(--green-500)" />
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:16, alignItems:'start' }}>
        <div>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:12 }}>
            <span style={{ font:'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)', letterSpacing:'var(--ls-overline)', textTransform:'uppercase', color:'var(--text-muted)' }}>Active &amp; recent runs</span>
            <FreshnessBadge ageMinutes={1} />
          </div>
          <div style={{ border:'1px solid var(--border-subtle)', borderRadius:'var(--radius-lg)', overflow:'hidden', background:'var(--surface-card)' }}>
            {PIPELINES.map((p) => (
              <button key={p.id} onClick={() => openRun(p)} style={{ width:'100%', display:'flex', alignItems:'center', gap:14, padding:'13px 16px', border:'none', borderBottom:'1px solid var(--border-subtle)', background:'transparent', cursor:'pointer', textAlign:'left' }}>
                <PipelineStatus state={p.state} size="sm" />
                <span style={{ flex:1, fontFamily:'var(--font-mono)', fontWeight:600, fontSize:'var(--fs-body-s)', color:'var(--text-strong)' }}>{p.name}</span>
                <span style={{ fontFamily:'var(--font-mono)', fontSize:'var(--fs-caption)', color:'var(--text-muted)' }}>{p.schedule}</span>
                <span style={{ fontFamily:'var(--font-mono)', fontSize:'var(--fs-caption)', color:'var(--text-subtle)', width:64, textAlign:'right' }}>{p.last}</span>
                <Icon name="chevron-right" size={16} />
              </button>
            ))}
          </div>
        </div>

        <Card>
          <div style={{ font:'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)', letterSpacing:'var(--ls-overline)', textTransform:'uppercase', color:'var(--text-muted)', marginBottom:16 }}>Resource utilisation</div>
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <ProgressMeter label="Warehouse storage" value={45.3} max={64} unit=" TB" tone="brand" />
            <ProgressMeter label="Compute (DBU/hr)" value={72} tone="ink" />
            <ProgressMeter label="Slot utilisation" value={88} tone="warning" />
            <ProgressMeter label="Queue depth" value={12} max={100} unit=" jobs" tone="info" />
          </div>
          <Divider style={{ margin:'18px 0' }} />
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <span style={{ font:'var(--fw-medium) var(--fs-body-s)/1 var(--font-sans)', color:'var(--text-body)' }}>Ingest throughput</span>
            <Sparkline data={[4,6,5,8,7,9,8,11,10,12]} width={120} height={30} />
          </div>
        </Card>
      </div>
    </div>
  );
}

/* --------------------------------------------------------- warehouse */
function Warehouse() {
  return (
    <div style={{ padding:28, display:'flex', flexDirection:'column', gap:16, maxWidth:1180 }}>
      <div style={{ display:'flex', gap:10, alignItems:'center' }}>
        <Badge tone="neutral">core</Badge><Badge tone="neutral">staging</Badge><Badge tone="neutral">marts</Badge>
        <span style={{ flex:1 }} />
        <FreshnessBadge ageMinutes={4} />
      </div>
      <DataTable
        columns={[
          { key:'name', header:'Table', mono:true, render:r => <span><span style={{color:'var(--text-subtle)'}}>{r.schema}.</span><span style={{color:'var(--text-strong)',fontWeight:700}}>{r.name}</span></span> },
          { key:'rows', header:'Rows', align:'right', mono:true, render:r => r.rows.toLocaleString('de-CH') },
          { key:'size', header:'Size', align:'right', mono:true, render:r => r.size + ' GB' },
          { key:'owner', header:'Owner', mono:true },
          { key:'fresh', header:'Freshness', render:r => <FreshnessBadge ageMinutes={r.fresh} /> },
          { key:'state', header:'Last run', render:r => <PipelineStatus state={r.state} size="sm" /> },
        ]}
        rows={TABLES} />
    </div>
  );
}

/* --------------------------------------------------------- pipelines */
function Pipelines({ openRun }) {
  return (
    <div style={{ padding:28, display:'flex', flexDirection:'column', gap:16, maxWidth:1180 }}>
      <DataTable
        columns={[
          { key:'name', header:'Pipeline', mono:true, render:r => <span style={{color:'var(--text-strong)',fontWeight:700}}>{r.name}</span> },
          { key:'freq', header:'Frequency' },
          { key:'schedule', header:'Schedule (cron)', mono:true },
          { key:'owner', header:'Owner', mono:true },
          { key:'last', header:'Duration', align:'right', mono:true },
          { key:'when', header:'Last run', align:'right', mono:true },
          { key:'state', header:'Status', render:r => <PipelineStatus state={r.state} size="sm" /> },
        ]}
        rows={PIPELINES} sortable={false} />
      <div>
        <Button variant="secondary" size="sm" iconLeft={<Icon name="git-branch" size={15} />} onClick={() => openRun(PIPELINES[0])}>Open payments_daily</Button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------- run detail */
function RunDetail({ pipeline, back }) {
  const p = pipeline || PIPELINES[0];
  return (
    <div style={{ padding:28, display:'flex', flexDirection:'column', gap:20, maxWidth:1000 }}>
      <button onClick={back} style={{ display:'inline-flex', alignItems:'center', gap:6, border:'none', background:'none', cursor:'pointer', color:'var(--text-muted)', font:'var(--fw-medium) var(--fs-body-s)/1 var(--font-sans)', padding:0, width:'fit-content' }}>
        <Icon name="arrow-left" size={16} /> Pipelines
      </button>

      <Card padding="lg">
        <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:20, flexWrap:'wrap' }}>
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:8 }}>
              <span style={{ fontFamily:'var(--font-mono)', fontWeight:700, fontSize:20, color:'var(--text-strong)' }}>{p.name}</span>
              <PipelineStatus state={p.state} />
            </div>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:'var(--fs-caption)', color:'var(--text-muted)' }}>run #4821 · trigger: schedule · {p.schedule}</div>
          </div>
          <div style={{ display:'flex', gap:10 }}>
            <Button size="sm" variant="secondary" iconLeft={<Icon name="rotate-cw" size={15} />}>Re-run</Button>
            <Button size="sm" variant="danger" iconLeft={<Icon name="square" size={15} />}>Abort</Button>
          </div>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:20, marginTop:22 }}>
          {[['Started','06:00:02'],['Duration',p.last],['Rows','48.2M'],['Cost','$0.84']].map(([k,v]) => (
            <div key={k}>
              <div style={{ font:'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)', letterSpacing:'var(--ls-overline)', textTransform:'uppercase', color:'var(--text-subtle)', marginBottom:4 }}>{k}</div>
              <div style={{ fontFamily:'var(--font-mono)', fontWeight:700, fontSize:16, color:'var(--text-strong)' }}>{v}</div>
            </div>
          ))}
        </div>
      </Card>

      <div>
        <div style={{ font:'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)', letterSpacing:'var(--ls-overline)', textTransform:'uppercase', color:'var(--text-muted)', marginBottom:12 }}>Task graph</div>
        <div style={{ border:'1px solid var(--border-subtle)', borderRadius:'var(--radius-lg)', overflow:'hidden', background:'var(--surface-card)' }}>
          {TASKS.map((t, i) => (
            <div key={t.id} style={{ display:'flex', alignItems:'center', gap:14, padding:'13px 16px', borderBottom: i<TASKS.length-1 ? '1px solid var(--border-subtle)' : 'none' }}>
              <span style={{ width:22, fontFamily:'var(--font-mono)', fontSize:'var(--fs-caption)', color:'var(--text-subtle)' }}>{String(i+1).padStart(2,'0')}</span>
              <PipelineStatus state={t.state} size="sm" />
              <span style={{ flex:1, fontFamily:'var(--font-mono)', fontWeight:600, fontSize:'var(--fs-body-s)', color:'var(--text-strong)' }}>{t.task}</span>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:'var(--fs-caption)', color:'var(--text-muted)', width:70, textAlign:'right' }}>{t.rows}</span>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:'var(--fs-caption)', color:'var(--text-subtle)', width:64, textAlign:'right' }}>{t.dur}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- app */
function ConsoleApp() {
  const [screen, setScreen] = React.useState('monitoring');
  const [pipeline, setPipeline] = React.useState(null);
  const openRun = (p) => { setPipeline(p); setScreen('run'); };
  const subtitles = {
    monitoring:'delta.eu-central-1 · 5 pipelines · 6 tables',
    warehouse:'6 tables · 3 schemas · 115.5 GB',
    pipelines:'5 pipelines scheduled',
    run: pipeline ? `pipeline: ${pipeline.name}` : '',
    lineage:'', query:'',
  };
  const titles = { monitoring:'Monitoring', warehouse:'Warehouse', pipelines:'Pipelines', run:'Run detail', lineage:'Lineage', query:'Query' };
  return (
    <div style={{ display:'flex', height:'100vh', overflow:'hidden', background:'var(--surface-page)' }}>
      <Sidebar screen={screen} setScreen={setScreen} />
      <div style={{ flex:1, display:'flex', flexDirection:'column', minWidth:0 }}>
        <TopBar title={titles[screen]} subtitle={subtitles[screen]} />
        <main style={{ flex:1, overflowY:'auto' }}>
          {screen === 'monitoring' && <Monitoring openRun={openRun} />}
          {screen === 'warehouse' && <Warehouse />}
          {screen === 'pipelines' && <Pipelines openRun={openRun} />}
          {screen === 'run' && <RunDetail pipeline={pipeline} back={() => setScreen('pipelines')} />}
          {['lineage','query'].includes(screen) && (
            <div style={{ padding:28 }}><Card padding="lg"><div style={{ display:'flex', alignItems:'center', gap:10, color:'var(--text-muted)', fontFamily:'var(--font-sans)' }}><Icon name="construction" size={18} /> {titles[screen]} — section stub.</div></Card></div>
          )}
        </main>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<ConsoleApp />);
})();
