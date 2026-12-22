import type { ReactNode } from "react";

export type EditorialCoverKind =
  | "buyer-seller-trust"
  | "interface-flow"
  | "exception-path"
  | "stranded-cost"
  | "license-rights"
  | "data-scope"
  | "diligence"
  | "human-review"
  | "migration-waves"
  | "disposition"
  | "independence"
  | "lifecycle"
  | "day-one"
  | "exit-evidence"
  | "inventory-links";

const navy = "#071b42";
const blue = "#1559a6";
const paper = "#f5f7fa";
const ice = "#eaf2fc";
const lightBlue = "#c7e0fc";
const mutedBlue = "#6d9ccc";
const outline = "#b9cfe7";

function Label({ x, y, children, fill = navy, align = "middle" }: {
  x: number; y: number; children: ReactNode; fill?: string; align?: "middle" | "start";
}) {
  return <text x={x} y={y} fill={fill} textAnchor={align} fontSize="11" fontWeight="600">{children}</text>;
}

function Tick({ x, y, stroke = blue }: { x: number; y: number; stroke?: string }) {
  return <path d={`M${x - 4} ${y}l3 3 5-6`} fill="none" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />;
}

function DocumentMark({ x, y, stroke = blue }: { x: number; y: number; stroke?: string }) {
  return <path transform={`translate(${x} ${y})`} d="M0 0h13l6 6v20H0ZM13 0v6h6M4 12h11M4 17h11M4 22h7" fill="none" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />;
}

export default function InsightCoverArt({ kind }: { kind: EditorialCoverKind }) {
  switch (kind) {
    case "buyer-seller-trust":
      return <image href="/insights/social-buyer-seller-trust.svg" width="360" height="190" />;
    case "interface-flow":
      return <>
        <rect width="360" height="190" fill={paper} />
        <path d="M180 0h180v190H180z" fill={ice} />
        <path d="M180 26v138" stroke={mutedBlue} strokeDasharray="3 5" />
        <g fill="white" stroke={outline}>
          <rect x="48" y="66" width="78" height="57" rx="7" />
          <rect x="234" y="40" width="77" height="40" rx="7" />
          <rect x="234" y="108" width="77" height="40" rx="7" />
        </g>
        <path d="M126 94h52m1 0h27V60h28m-28 34v34h28" fill="none" stroke={blue} strokeWidth="1.8" />
        <circle cx="180" cy="94" r="9" fill={blue} />
        <Label x={87} y={98}>Application</Label><Label x={272} y={64}>Orders</Label><Label x={272} y={132}>Reporting</Label>
        <Label x={180} y={157} fill={blue}>Interface</Label>
      </>;
    case "exception-path":
      return <>
        <rect width="360" height="190" fill={navy} />
        <path d="M44 78h272" fill="none" stroke="#48668c" strokeWidth="2" strokeDasharray="5 5" />
        <path d="M44 78h66c21 0 25 49 49 49h42c24 0 28-49 49-49h66" fill="none" stroke={lightBlue} strokeWidth="2.2" />
        <g fill={navy} stroke={lightBlue} strokeWidth="2"><circle cx="44" cy="78" r="6" /><circle cx="316" cy="78" r="6" /><circle cx="180" cy="127" r="7" /></g>
        <rect x="140" y="34" width="80" height="22" rx="5" fill="#162f58" />
        <Label x={180} y={49} fill={lightBlue}>Standard path</Label>
        <Label x={180} y={156} fill={lightBlue}>Exception</Label>
      </>;
    case "stranded-cost":
      return <>
        <rect width="360" height="190" fill={ice} />
        <path d="M41 148h277" stroke={outline} />
        <path d="M215 30v122" stroke={blue} strokeDasharray="3 4" />
        <Label x={215} y={23} fill={blue}>TSA exit</Label>
        <Label x={42} y={53} align="start">Operational support</Label>
        <rect x="42" y="62" width="173" height="12" rx="4" fill={blue} />
        <Label x={42} y={106} align="start">Legacy commitments</Label>
        <rect x="42" y="115" width="268" height="12" rx="4" fill={outline} />
        <path d="M215 115h91a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4h-91z" fill={mutedBlue} />
        <Label x={264} y={169} fill={blue}>Costs continue</Label>
      </>;
    case "license-rights":
      return <>
        <rect width="360" height="190" fill={paper} />
        <rect x="62" y="55" width="92" height="79" rx="8" fill="white" stroke={outline} />
        <rect x="73" y="66" width="70" height="38" rx="4" fill={ice} />
        <path d="M82 78h14m-14 9h45m-45 7h27" fill="none" stroke={mutedBlue} strokeLinecap="round" />
        <Label x={108} y={122}>Application</Label>
        <path d="M154 95h51m-7-5 7 5-7 5" stroke={blue} fill="none" strokeWidth="1.6" />
        <rect x="207" y="35" width="89" height="120" rx="7" fill="white" stroke={outline} />
        <DocumentMark x={242} y={54} />
        <circle cx="247" cy="104" r="5.5" fill="none" stroke={blue} strokeWidth="1.6" />
        <path d="M252 104h14m-3 0v5m-4-5v4" fill="none" stroke={blue} strokeWidth="1.6" />
        <Label x={251} y={137}>Right to use</Label>
      </>;
    case "data-scope":
      return <>
        <rect width="360" height="190" fill={ice} />
        <g transform="translate(49 59)">
          {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i % 4 * 15} y={Math.floor(i / 4) * 15} width="10" height="10" rx="2" fill={i % 2 ? mutedBlue : blue} />)}
        </g>
        <Label x={76} y={129}>Shared data</Label>
        <path d="M115 80h47m0 0v-27h40m-40 27v45h40" stroke={blue} fill="none" strokeWidth="1.5" />
        {["Buyer scope", "Seller scope"].map((label, i) => <g key={label} transform={`translate(204 ${30 + i * 73})`}>
          <rect width="104" height="48" rx="6" fill="white" stroke={outline} />
          <Label x={52} y={19}>{label}</Label>
          <path d={i === 0 ? "M20 32h11m6 0h23m7 0h18" : "M20 32h22m6 0h10m7 0h20"} stroke={i === 0 ? blue : mutedBlue} strokeWidth="3" strokeLinecap="round" />
        </g>)}
      </>;
    case "diligence":
      return <>
        <rect width="360" height="190" fill={paper} />
        <path d="M47 61h65l13 13h97v78H47z" fill={ice} stroke={outline} />
        <rect x="120" y="31" width="163" height="122" rx="8" fill="white" stroke={outline} />
        <Label x={140} y={54} align="start" fill={blue}>Diligence file</Label>
        {["Inventory", "Contracts", "Risks"].map((label, i) => <g key={label} transform={`translate(140 ${74 + i * 22})`}>
          <circle r="6" cy="-3" fill={ice} /><Tick x={0} y={-3} />
          <Label x={15} y={1} align="start">{label}</Label>
          <path d="M95-3h31" stroke={outline} strokeWidth="2" strokeLinecap="round" />
        </g>)}
      </>;
    case "human-review":
      return <>
        <rect width="360" height="190" fill={navy} />
        <path d="M65 87h230" stroke={mutedBlue} strokeDasharray="3 5" />
        {["Evidence", "AI draft", "Approval"].map((label, i) => <g key={label} transform={`translate(${66 + i * 114} 87)`}>
          <rect x="-24" y="-24" width="48" height="48" rx="10" fill={i === 2 ? blue : "#16325a"} stroke={mutedBlue} />
          {i === 0 && <DocumentMark x={-9} y={-13} stroke={lightBlue} />}
          {i === 1 && <path d="M0-13 3-3l10 3L3 3 0 13-3 3-13 0-3-3Z" fill="none" stroke={lightBlue} strokeWidth="1.5" />}
          {i === 2 && <><circle r="12" fill="none" stroke={lightBlue} /><Tick x={0} y={0} stroke={lightBlue} /></>}
          <Label x={0} y={47} fill={lightBlue}>{label}</Label>
        </g>)}
      </>;
    case "migration-waves":
      return <>
        <rect width="360" height="190" fill={paper} />
        <path d="M90 45h220M90 85h220M90 125h220M127 32v115m43-115v115m43-115v115m43-115v115" stroke={outline} opacity=".65" />
        <Label x={40} y={49} align="start">Wave 1</Label><Label x={40} y={89} align="start">Wave 2</Label><Label x={40} y={129} align="start">Wave 3</Label>
        <g fill={blue}><rect x="91" y="38" width="81" height="14" rx="4" /><rect x="146" y="78" width="88" height="14" rx="4" /><rect x="210" y="118" width="91" height="14" rx="4" /></g>
        <path d="M170 51v19h20v8m43 15v17h27v8" fill="none" stroke={mutedBlue} strokeWidth="1.7" />
        <circle cx="190" cy="73" r="4" fill={blue} /><Label x={190} y={166} fill={blue}>Linked dependencies</Label>
      </>;
    case "disposition":
      return <>
        <rect width="360" height="190" fill={ice} />
        <rect x="43" y="71" width="96" height="48" rx="6" fill={navy} />
        <Label x={91} y={99} fill="white">Application</Label>
        <path d="M139 95h39m0 0V44h46m-46 51h46m-46 0v51h46" fill="none" stroke={blue} strokeWidth="1.7" />
        <circle cx="178" cy="95" r="4" fill={blue} />
        {["Migrate", "Replace", "Retire"].map((label, i) => (
          <g key={label} transform={`translate(224 ${28+i*51})`}>
            <rect width="91" height="32" rx="5" fill="white" stroke={outline} /><Label x={45.5} y={20}>{label}</Label>
          </g>
        ))}
      </>;
    case "independence":
      return <>
        <rect width="360" height="190" fill={paper} />
        <path d="M64 95h232" stroke={outline} strokeWidth="2" />
        <path d="M64 95h116" stroke={blue} strokeWidth="2" />
        <path d="M180 95h116" stroke={blue} strokeWidth="2" strokeDasharray="4 5" />
        <circle cx="90" cy="95" r="22" fill="white" stroke={blue} strokeWidth="1.6" />
        <circle cx="270" cy="95" r="22" fill={blue} />
        <Tick x={90} y={95} /><Tick x={270} y={95} stroke="white" />
        <Label x={90} y={138}>Day 1</Label><Label x={270} y={138}>Independence</Label>
        <Label x={180} y={69} fill={blue}>TSA period</Label>
      </>;
    case "lifecycle":
      return <>
        <rect width="360" height="190" fill={navy} />
        <path d="M45 105h55q30 0 30-26t30-26h40q30 0 30 26t30 26h55" fill="none" stroke={lightBlue} strokeWidth="1.8" />
        {[ [45,105], [100,105], [130,79], [180,53], [230,79], [260,105], [315,105] ].map(([x,y], i) => (
          <circle key={i} cx={x} cy={y} r={i === 3 ? 9 : 5} fill={i === 3 ? lightBlue : navy} stroke={lightBlue} strokeWidth="1.7" />
        ))}
        <Label x={45} y={132} fill={lightBlue}>Discovery</Label><Label x={180} y={33} fill={lightBlue}>Day 1</Label><Label x={315} y={132} fill={lightBlue}>TSA exit</Label>
        <Label x={180} y={157} fill="#98bde5">Seven connected stages</Label>
      </>;
    case "day-one":
      return <>
        <rect width="360" height="190" fill={ice} />
        <path d="M57 148h246" stroke={outline} />
        <path d="M184 147V48h77v99" fill="none" stroke={blue} strokeWidth="2" />
        <rect x="194" y="62" width="57" height="85" rx="3" fill="white" stroke={outline} />
        <path d="M217 112h14m-5-5 5 5-5 5" fill="none" stroke={blue} strokeWidth="1.5" />
        <Label x={222} y={95}>Day 1</Label>
        {[71, 98, 125].map((y) => <g key={y}><circle cx="68" cy={y} r="8" fill="white" stroke={outline} /><Tick x={68} y={y} /><path d={`M83 ${y}h59`} stroke={mutedBlue} strokeWidth="3" strokeLinecap="round" /></g>)}
        <path d="M145 98h28m-5-5 5 5-5 5" stroke={blue} fill="none" strokeWidth="1.5" />
        <Label x={108} y={163} fill={blue}>Readiness checks</Label>
      </>;
    case "exit-evidence":
      return <>
        <rect width="360" height="190" fill={navy} />
        <rect x="95" y="32" width="169" height="126" rx="9" fill="#15325b" stroke={mutedBlue} />
        <Label x={117} y={54} align="start" fill={lightBlue}>Exit record</Label>
        {["Service obligation", "Readiness test", "Signed approval"].map((label, i) => <g key={label} transform={`translate(115 ${76+i*24})`}>
          <path d="M0 11h129" stroke="#385985" />
          <Label x={2} y={2} align="start" fill={lightBlue}>{label}</Label><Tick x={123} y={-2} stroke={lightBlue} />
        </g>)}
        <path d="M275 95h34m-5-5 5 5-5 5" stroke={lightBlue} fill="none" strokeWidth="1.5" />
        <Label x={295} y={119} fill={lightBlue}>Exit</Label>
      </>;
    case "inventory-links":
      return <>
        <rect width="360" height="190" fill={paper} />
        <g fill="white" stroke={outline}><rect x="37" y="54" width="75" height="69" rx="7" /><rect x="142" y="54" width="75" height="69" rx="7" /><rect x="247" y="54" width="75" height="69" rx="7" /></g>
        <g stroke={mutedBlue} strokeWidth="2" strokeLinecap="round">
          <path d="M49 77h48m-48 11h39m-39 11h27M154 77h48m-48 11h39m-39 11h27M259 77h48m-48 11h39m-39 11h27" />
        </g>
        <path d="M112 89h30m75 0h29" stroke={blue} strokeWidth="2" strokeDasharray="3 4" />
        <Label x={75} y={142}>Apps</Label><Label x={179} y={142}>Data</Label><Label x={284} y={142}>Sites</Label>
        <Label x={180} y={165} fill={blue}>Missing connections</Label>
      </>;
  }
}
