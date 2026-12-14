import type { ReactNode } from "react";
import {
  ArrowDown, ArrowRight, Bell, CalendarDays, Check, ClipboardCheck, Database,
  Factory, FileCheck, KeyRound, ListChecks, MapPin, PackageCheck, Server, Truck, UserRound, Warehouse,
} from "lucide-react";
import styles from "./WorkstreamIllustration.module.css";

const descriptions = {
  technology: "Example IT cutover: application readiness and a data load feed the cutover plan.",
  people: "Example employee handoff: payroll owner assigned and benefits confirmed.",
  finance: "Example financial close: opening balances reconciled.",
  legal: "Example contract transfer: required counterparty consent received.",
  safety: "Example site readiness: permit verified and safety review signed off.",
  procurement: "Example supplier handoff: a supply agreement transfers from seller to buyer.",
  facilities: "Example site transfer: workplace access tested.",
  operations: "Example order flow: production, warehouse, and dispatch.",
  change: "Example employee communications: a Day 1 briefing and manager training.",
};

type WorkstreamKind = keyof typeof descriptions;

function Paper({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`${styles.paper} ${className}`}>{children}</div>;
}

function Status({ children }: { children: ReactNode }) {
  return <span className={styles.status}><Check aria-hidden="true" size={12} />{children}</span>;
}

function CheckLine({ children }: { children: ReactNode }) {
  return <span className={styles.checkLine}><Check aria-hidden="true" size={12} />{children}</span>;
}

function Scene({ kind }: { kind: WorkstreamKind }) {
  switch (kind) {
    case "technology":
      return (
        <div className={styles.stack}>
          <div className={styles.nodes}>
            <Paper className={styles.node}><Server size={15} />Apps ready</Paper>
            <Paper className={styles.node}><Database size={15} />Data loaded</Paper>
          </div>
          <div className={styles.branch}><ArrowDown size={15} /></div>
          <div className={styles.darkNode}><CalendarDays size={15} />Cutover plan</div>
        </div>
      );
    case "people":
      return (
        <Paper className={`${styles.sheet} ${styles.lifted}`}>
          <div className={styles.paperHeader}>
            <span className={styles.paperIcon}><UserRound size={18} /></span>
            <div><strong>Employee handoff</strong><small>Buyer onboarding</small></div>
          </div>
          <div className={styles.checklist}><CheckLine>Payroll owner assigned</CheckLine><CheckLine>Benefits confirmed</CheckLine></div>
        </Paper>
      );
    case "finance":
      return (
        <Paper className={`${styles.sheet} ${styles.financeSheet}`}>
          <div className={styles.recordLabel}>Close checklist</div>
          <strong>Opening balances</strong>
          <div className={styles.financeBottom}>
            <Status>Reconciled</Status>
            <svg viewBox="0 0 81 33" width="81" height="33" fill="none">
              <path d="M1 31h79" stroke="#acc3df" />
              <rect x="6" y="15" width="12" height="15" rx="2" fill="#b7d0ee" />
              <rect x="25" y="8" width="12" height="22" rx="2" fill="#7ca5d6" />
              <rect x="44" y="12" width="12" height="18" rx="2" fill="#598ccb" />
              <rect x="63" y="3" width="12" height="27" rx="2" fill="#1559a6" />
            </svg>
          </div>
        </Paper>
      );
    case "legal":
      return (
        <div className={styles.legalScene}>
          <Paper className={`${styles.sheet} ${styles.lifted}`}>
            <div className={styles.paperHeader}>
              <span className={styles.paperIcon}><FileCheck size={18} /></span>
              <div><strong>Contract transfer</strong><small>Counterparty consent</small></div>
            </div>
            <div className={styles.documentLines}><i /><i /></div>
          </Paper>
          <div className={styles.legalStamp}><Status>Consent received</Status></div>
        </div>
      );
    case "safety":
      return (
        <Paper className={styles.sheet}>
          <div className={styles.paperHeader}>
            <span className={styles.paperIcon}><ClipboardCheck size={18} /></span>
            <div><strong>Site readiness</strong><small>Pre-close checks</small></div>
          </div>
          <div className={styles.checklist}><CheckLine>Permit verified</CheckLine><CheckLine>Safety review signed</CheckLine></div>
        </Paper>
      );
    case "procurement":
      return (
        <div className={styles.stack}>
          <div className={styles.darkNode}><PackageCheck size={15} />Supply agreement</div>
          <div className={styles.handoff}>
            <Paper className={styles.node}>Seller</Paper>
            <ArrowRight size={21} />
            <Paper className={styles.node}>Buyer</Paper>
          </div>
        </div>
      );
    case "facilities":
      return (
        <div className={styles.siteScene}>
          <svg className={styles.floorPlan} viewBox="0 0 234 104" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M10 20h35V8h64v12h78v17h34v50h-54v9H33V76H10z" />
            <path d="M45 20v45h37v31m27-76v45h45v31m0-31V36h33m-78 29H82m-72 11h23V50h12m122 37v-8h54" />
            <path d="M0 87h25m162-83v25m26 18h21M95 96v8" strokeDasharray="2 4" />
          </svg>
          <Paper className={`${styles.sheet} ${styles.siteRecord}`}>
            <div className={styles.paperHeader}>
              <span className={styles.paperIcon}><MapPin size={18} /></span>
              <div><strong>Site transfer</strong><small>Facilities handoff</small></div>
            </div>
            <Status>Access tested</Status>
          </Paper>
          <span className={styles.sitePin}><KeyRound size={17} /></span>
        </div>
      );
    case "operations":
      return (
        <div className={styles.stack}>
          <div className={styles.flowLabel}>Order flow</div>
          <div className={styles.flow}>
            <Paper className={styles.flowNode}><Factory size={19} />Production</Paper>
            <ArrowRight size={13} />
            <Paper className={styles.flowNode}><Warehouse size={19} />Warehouse</Paper>
            <ArrowRight size={13} />
            <Paper className={styles.flowNode}><Truck size={19} />Dispatch</Paper>
          </div>
        </div>
      );
    case "change":
      return (
        <div className={styles.changeScene}>
          <Paper className={`${styles.sheet} ${styles.lifted}`}>
            <div className={styles.paperHeader}>
              <span className={styles.paperIcon}><Bell size={18} /></span>
              <div><strong>Day 1 briefing</strong><small>Employee announcement</small></div>
            </div>
            <div className={styles.documentLines}><i /><i /></div>
          </Paper>
          <div className={`${styles.darkNode} ${styles.changeNote}`}><ListChecks size={14} />Manager training</div>
        </div>
      );
  }
}

export default function WorkstreamIllustration({ kind }: { kind: WorkstreamKind }) {
  return (
    <div data-workstream-animation="" className={`${styles.canvas} ${styles[kind]}`} role="img" aria-label={descriptions[kind]}>
      <svg viewBox="0 0 360 140" preserveAspectRatio="xMidYMid slice" className={styles.construction} aria-hidden="true">
        <path d="M-24 135h81V42h60m267 6h-85v74h-51M46 17h27m207 102v22m-154-8h46m65-117h50" />
        <circle cx="57" cy="42" r="3" /><circle cx="299" cy="122" r="3" /><circle cx="117" cy="42" r="2" />
        <path d="M22 71h8m-4-4v8m302 20h8m-4-4v8" />
      </svg>
      <div className={styles.scene} aria-hidden="true"><Scene kind={kind} /></div>
    </div>
  );
}
