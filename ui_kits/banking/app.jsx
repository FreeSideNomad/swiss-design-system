(() => {
/* Commercial banking portal — Swiss International Typographic Style.
   Well-factored single-file app: shell (sidebar + topbar) and three screens
   (Dashboard, Account, New payment). Composes the design-system primitives. */
const {
  SwissLogo, Icon, IconButton, Button, Input, Select, Card,
  AccountCard, TransactionRow, TransferSummary, IBAN, CurrencyValue,
  Stat, Sparkline, StatusPill, Badge, Tabs, Toast, Divider,
} = window.SWISSDesignSystem_06a3a3;

/* ------------------------------------------------------------------ data */
const ACCOUNTS = [
  { id: 'chf', name: 'Business Current', type: 'CHF Account', currency: 'CHF', iban: 'CH9300762011623852957', balance: 1284500.20, available: 1250000, icon: 'landmark', trend: [6,7,6.5,8,8.2,9,9.4] },
  { id: 'usd', name: 'USD Operating', type: 'USD Account', currency: 'USD', iban: 'CH5604835012345678009', balance: 342100.00, available: 342100, icon: 'globe', trend: [5,5.4,5,4.6,4.8,4.4,4.2] },
  { id: 'sav', name: 'Reserve', type: 'CHF Savings', currency: 'CHF', iban: 'CH2609000000123456789', balance: 5000000.00, available: 5000000, icon: 'piggy-bank', trend: [4,4,4,4.2,4.5,4.8,5] },
];

const TX = [
  { id: 1, description: 'Salary run — payroll', counterparty: 'SEPA batch', date: '28 Jun 2026', category: 'salary', amount: -184200.00, balance: 1284500.20 },
  { id: 2, description: 'Lieferant AG', counterparty: 'Transfer', date: '27 Jun 2026', category: 'transfer', amount: -12500.00, balance: 1468700.20 },
  { id: 3, description: 'Invoice 2026-0311 — Novara SA', counterparty: 'Incoming', date: '26 Jun 2026', category: 'transfer', amount: 88400.00, balance: 1481200.20 },
  { id: 4, description: 'SBB Business travel', counterparty: 'Card ••4821', date: '25 Jun 2026', category: 'card', amount: -2340.55, balance: 1392800.20 },
  { id: 5, description: 'Card fees — June', counterparty: 'Card ••4821', date: '25 Jun 2026', category: 'fee', amount: -49.00, balance: 1395140.75 },
  { id: 6, description: 'FX settlement EUR→CHF', counterparty: 'Treasury', date: '24 Jun 2026', category: 'fx', amount: 214900.00, balance: 1395189.75 },
  { id: 7, description: 'Direct debit — Swisscom', counterparty: 'DD mandate', date: '23 Jun 2026', category: 'direct_debit', amount: -1290.40, balance: 1180289.75 },
];

const NAV = [
  { id: 'dashboard', label: 'Overview', icon: 'layout-dashboard' },
  { id: 'accounts', label: 'Accounts', icon: 'wallet' },
  { id: 'payments', label: 'Payments', icon: 'arrow-left-right' },
  { id: 'cards', label: 'Cards', icon: 'credit-card' },
  { id: 'statements', label: 'Statements', icon: 'file-text' },
  { id: 'admin', label: 'Administration', icon: 'settings' },
];

/* --------------------------------------------------------------- sidebar */
function Sidebar({ screen, setScreen }) {
  return (
    <aside style={{ width: 236, flex: 'none', background: 'var(--surface-card)', borderRight: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '22px 20px', borderBottom: '1px solid var(--border-subtle)' }}>
        <SwissLogo variant="lockup" word="LEDGER" height={26} />
      </div>
      <nav style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 2, flex: 1 }}>
        {NAV.map((n) => {
          const active = screen === n.id || (screen === 'account' && n.id === 'accounts') || (screen === 'payment' && n.id === 'payments');
          return (
            <button key={n.id} onClick={() => setScreen(n.id)}
              style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '10px 12px', border: 'none', cursor: 'pointer',
                background: active ? 'var(--brand-subtle)' : 'transparent', color: active ? 'var(--brand)' : 'var(--text-body)',
                borderRadius: 'var(--radius-md)', font: 'var(--fw-medium) var(--fs-body-s)/1 var(--font-sans)', textAlign: 'left',
                borderLeft: active ? '2px solid var(--brand)' : '2px solid transparent', paddingLeft: 12 }}>
              <Icon name={n.icon} size={18} />{n.label}
            </button>
          );
        })}
      </nav>
      <div style={{ padding: 14, borderTop: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--neutral-900)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', font: '700 13px/1 var(--font-sans)' }}>ER</span>
        <div style={{ minWidth: 0 }}>
          <div style={{ font: 'var(--fw-semibold) var(--fs-body-s)/1.1 var(--font-sans)', color: 'var(--text-strong)' }}>Elena Roth</div>
          <div style={{ font: '400 11px/1.2 var(--font-mono)', color: 'var(--text-muted)' }}>Treasury · Admin</div>
        </div>
      </div>
    </aside>
  );
}

/* ---------------------------------------------------------------- topbar */
function TopBar({ title, onNewPayment }) {
  return (
    <header style={{ height: 68, flex: 'none', display: 'flex', alignItems: 'center', gap: 20, padding: '0 28px', borderBottom: '1px solid var(--border-subtle)', background: 'var(--surface-card)' }}>
      <h1 style={{ margin: 0, font: '900 24px/1 var(--font-sans)', letterSpacing: '-0.02em', color: 'var(--text-strong)', flex: 1 }}>{title}</h1>
      <div style={{ width: 260 }}>
        <Input placeholder="Search payee, IBAN, reference…" icon={<Icon name="search" size={17} />} inputStyle={{ fontSize: 'var(--fs-body-s)' }} style={{ '--h': '40px' }} />
      </div>
      <IconButton name="bell" label="Notifications" variant="ghost" />
      <Button onClick={onNewPayment} iconLeft={<Icon name="plus" size={16} />}>New payment</Button>
    </header>
  );
}

/* ------------------------------------------------------------- dashboard */
function Dashboard({ openAccount }) {
  const total = ACCOUNTS.filter(a => a.currency === 'CHF').reduce((s, a) => s + a.balance, 0);
  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 1120 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        <Stat label="Total balance · CHF" value={<CurrencyValue amount={total} currency="CHF" size="md" />} delta={3.4} trend={[6,7,6.5,8,8.2,9,9.4]} caption="vs. last month" />
        <Stat label="Cash out (30d)" value="212'480" unit="CHF" delta={-6.1} invertDelta trend={[9,8,8,7,7,6,6]} trendColor="var(--green-500)" />
        <Stat label="Pending payments" value="4" delta={0} trend={[2,3,2,4,3,4,4]} caption="CHF 26'380 total" />
        <Stat label="FX exposure" value="0.34" unit="M USD" delta={1.2} trend={[3,3.4,3.2,3,3.3,3.4,3.4]} />
      </div>

      <div>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12 }}>
          <span style={{ font: 'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)', letterSpacing: 'var(--ls-overline)', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Accounts</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {ACCOUNTS.map((a) => (
            <AccountCard key={a.id} name={a.name} type={a.type} iban={a.iban} balance={a.balance} available={a.available} currency={a.currency} icon={a.icon} onClick={() => openAccount(a)} />
          ))}
        </div>
      </div>

      <div>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12 }}>
          <span style={{ font: 'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)', letterSpacing: 'var(--ls-overline)', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Recent activity</span>
          <a href="#" onClick={(e)=>e.preventDefault()} style={{ font: 'var(--fw-semibold) var(--fs-body-s)/1 var(--font-sans)', color: 'var(--text-link)' }}>View all</a>
        </div>
        <div style={{ border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', background: 'var(--surface-card)' }}>
          {TX.slice(0, 6).map((t) => <TransactionRow key={t.id} {...t} currency="CHF" />)}
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------- account detail */
function AccountScreen({ account, back, openPayment }) {
  const [tab, setTab] = React.useState('statement');
  const a = account || ACCOUNTS[0];
  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 1000 }}>
      <button onClick={back} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)', font: 'var(--fw-medium) var(--fs-body-s)/1 var(--font-sans)', padding: 0, width: 'fit-content' }}>
        <Icon name="arrow-left" size={16} /> Back to overview
      </button>

      <Card padding="lg">
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <span style={{ font: '900 24px/1 var(--font-sans)', letterSpacing: '-0.02em', color: 'var(--text-strong)' }}>{a.name}</span>
              <StatusPill status="active" />
            </div>
            <IBAN value={a.iban} copyable size="sm" />
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ font: 'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)', letterSpacing: 'var(--ls-overline)', textTransform: 'uppercase', color: 'var(--text-subtle)', marginBottom: 6 }}>Available balance</div>
            <CurrencyValue amount={a.balance} currency={a.currency} size="xl" />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
          <Button size="sm" onClick={openPayment} iconLeft={<Icon name="arrow-up-right" size={15} />}>Send money</Button>
          <Button size="sm" variant="secondary" iconLeft={<Icon name="download" size={15} />}>Statement PDF</Button>
          <Button size="sm" variant="ghost" iconLeft={<Icon name="repeat" size={15} />}>Standing orders</Button>
        </div>
      </Card>

      <Tabs value={tab} onChange={setTab} items={[
        { id: 'statement', label: 'Statement' },
        { id: 'details', label: 'Details' },
        { id: 'standing', label: 'Standing orders' },
      ]} />

      {tab === 'statement' && (
        <div style={{ border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', background: 'var(--surface-card)' }}>
          {TX.map((t) => <TransactionRow key={t.id} {...t} currency={a.currency} />)}
        </div>
      )}
      {tab === 'details' && (
        <Card>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px 40px', fontFamily: 'var(--font-sans)' }}>
            {[['Account holder','ACME Holding AG'],['IBAN', a.iban.replace(/(.{4})/g,'$1 ').trim()],['BIC / SWIFT','UBSWCHZH80A'],['Currency', a.currency],['Type', a.type],['Opened','14:05 · 3 Mar 2019']].map(([k,v]) => (
              <div key={k}>
                <div style={{ font: 'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)', letterSpacing: 'var(--ls-overline)', textTransform: 'uppercase', color: 'var(--text-subtle)', marginBottom: 4 }}>{k}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 'var(--fs-body-s)', color: 'var(--text-strong)' }}>{v}</div>
              </div>
            ))}
          </div>
        </Card>
      )}
      {tab === 'standing' && <Card><div style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-sans)' }}>No standing orders on this account.</div></Card>}
    </div>
  );
}

/* ------------------------------------------------------------ new payment */
function PaymentScreen({ back, onDone }) {
  const [step, setStep] = React.useState('form');
  const [form, setForm] = React.useState({ from: 'Business Current — CHF', to: 'Lieferant AG', iban: 'CH5604835011043872210', amount: '12500', reference: 'Invoice 2026-0148' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div style={{ padding: 28, maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <button onClick={back} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)', font: 'var(--fw-medium) var(--fs-body-s)/1 var(--font-sans)', padding: 0, width: 'fit-content' }}>
        <Icon name="arrow-left" size={16} /> Cancel
      </button>
      <h2 style={{ margin: 0, font: '900 24px/1 var(--font-sans)', letterSpacing: '-0.02em', color: 'var(--text-strong)' }}>New payment</h2>

      {step === 'form' && (
        <Card padding="lg">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <Select label="From account" value={form.from} onChange={set('from')} options={['Business Current — CHF', 'USD Operating — USD', 'Reserve — CHF']} />
            <Input label="Beneficiary" value={form.to} onChange={set('to')} />
            <Input label="Beneficiary IBAN" value={form.iban} onChange={set('iban')} inputStyle={{ fontFamily: 'var(--font-mono)', letterSpacing: '0.04em' }} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <Input label="Amount (CHF)" value={form.amount} onChange={set('amount')} inputStyle={{ fontFamily: 'var(--font-mono)' }} icon={<Icon name="banknote" size={17} />} />
              <Input label="Value date" value="2 Jul 2026" onChange={()=>{}} icon={<Icon name="calendar" size={17} />} />
            </div>
            <Input label="Reference" value={form.reference} onChange={set('reference')} />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <Button variant="ghost" onClick={back}>Cancel</Button>
              <Button onClick={() => setStep('review')} iconRight={<Icon name="arrow-right" size={16} />}>Review</Button>
            </div>
          </div>
        </Card>
      )}

      {step === 'review' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <TransferSummary
            fromName="Business Current" fromIban="CH93 •••• 2957"
            toName={form.to} toIban={form.iban.replace(/(.{4})/g,'$1 ').trim()}
            amount={parseFloat(form.amount) || 0} fee={2.50} valueDate="2 Jul 2026" reference={form.reference} style={{ maxWidth: '100%' }} />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <Button variant="ghost" onClick={() => setStep('form')}>Back</Button>
            <Button onClick={() => onDone(form)} iconLeft={<Icon name="check" size={16} />}>Confirm &amp; sign</Button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------- app */
function App() {
  const [screen, setScreen] = React.useState('dashboard');
  const [account, setAccount] = React.useState(null);
  const [toast, setToast] = React.useState(null);

  const titles = { dashboard: 'Overview', accounts: 'Accounts', account: account ? account.name : 'Account', payments: 'Payments', payment: 'New payment', cards: 'Cards', statements: 'Statements', admin: 'Administration' };

  const nav = (s) => { setScreen(s === 'accounts' ? 'dashboard' : s); };

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--surface-page)' }}>
      <Sidebar screen={screen} setScreen={nav} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopBar title={titles[screen] || 'Overview'} onNewPayment={() => setScreen('payment')} />
        <main style={{ flex: 1, overflowY: 'auto' }}>
          {(screen === 'dashboard') && <Dashboard openAccount={(a) => { setAccount(a); setScreen('account'); }} />}
          {screen === 'account' && <AccountScreen account={account} back={() => setScreen('dashboard')} openPayment={() => setScreen('payment')} />}
          {screen === 'payment' && <PaymentScreen back={() => setScreen('dashboard')} onDone={() => { setScreen('dashboard'); setToast('Transfer executed — reference LX2026-0148'); setTimeout(() => setToast(null), 3600); }} />}
          {['payments','cards','statements','admin'].includes(screen) && (
            <div style={{ padding: 28, color: 'var(--text-muted)', fontFamily: 'var(--font-sans)' }}>
              <Card padding="lg"><div style={{ display:'flex', alignItems:'center', gap:10 }}><Icon name="construction" size={18} /> {titles[screen]} — section stub.</div></Card>
            </div>
          )}
        </main>
      </div>
      {toast && (
        <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1000 }}>
          <Toast tone="success" title="Payment signed" message={toast} onClose={() => setToast(null)} />
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
})();
