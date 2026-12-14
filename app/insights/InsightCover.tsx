import InsightCoverArt from "./InsightCoverArt";
import type { EditorialCoverKind } from "./InsightCoverArt";

export type InsightCoverKind = "support" | "cutover" | "capacity" | EditorialCoverKind;

const capacity = [
  [1, 0, 1, 1, 0],
  [0, 1, 1, 1, 1],
  [1, 1, 1, 0, 0],
] as const;

export default function InsightCover({ kind }: { kind: InsightCoverKind }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 360 190"
      className="block h-auto w-full"
    >
      {kind === "support" && (
        <>
          <rect width="360" height="190" fill="#071b42" />
          <g fill="none" stroke="#28466f">
            <circle cx="180" cy="90" r="65" />
            <circle cx="180" cy="90" r="84" strokeDasharray="2 5" />
            <path d="M94 56h47l14 16m56 32 22 24h33m-153 6h28l17-22" stroke="#6196cf" />
          </g>
          <g fill="#102d56" stroke="#6196cf">
            <circle cx="86" cy="56" r="13" />
            <circle cx="271" cy="128" r="13" />
            <circle cx="107" cy="134" r="13" />
            <rect x="145" y="55" width="70" height="70" rx="14" />
          </g>
          <g fill="none" stroke="#c7e0fc" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
            <path d="m82 56 3 3 5-6m177 75 3 3 5-6m-172 9 3 3 5-6" />
            <rect x="163" y="76" width="34" height="22" rx="2" />
            <path d="M158 104h44" />
          </g>
          <text x="180" y="164" textAnchor="middle" fill="#c7e0fc" fontSize="11" fontWeight="600" letterSpacing="1.5">LOCAL SUPPORT</text>
        </>
      )}
      {kind === "cutover" && (
        <>
          <rect width="360" height="190" fill="#f5f7fa" />
          <path fill="#e7eff9" d="M178 0h182v190H178z" />
          <path d="M178 55v102" stroke="#1559a6" strokeDasharray="3 5" />
          <rect x="146" y="31" width="64" height="24" rx="4" fill="#071b42" />
          <text x="178" y="47" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Cutover</text>
          <g fill="none" stroke="#1559a6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M59 88h244m-7-5 7 5-7 5" strokeWidth="1.5" />
            <path d="M59 114h212m-7-5 7 5-7 5M91 140h212m-7-5 7 5-7 5" opacity=".45" />
          </g>
          <g fill="#f5f7fa" stroke="#1559a6" strokeWidth="1.5">
            <circle cx="59" cy="88" r="5" />
            <circle cx="59" cy="114" r="4" />
            <circle cx="91" cy="140" r="4" />
          </g>
          <g fill="#1559a6">
            <rect x="128" y="81" width="26" height="14" rx="3" />
            <rect x="204" y="107" width="26" height="14" rx="3" />
            <rect x="243" y="133" width="26" height="14" rx="3" />
          </g>
          <g fill="#38536e" fontSize="11" fontWeight="600" textAnchor="middle">
            <text x="91" y="171">Seller</text>
            <text x="267" y="171">Buyer</text>
          </g>
        </>
      )}
      {kind === "capacity" && (
        <>
          <rect width="360" height="190" fill="#eaf2fc" />
          <rect x="67" y="27" width="226" height="136" rx="10" fill="white" stroke="#c3d8ee" />
          <path d="M67 63h226" stroke="#d9e6f5" />
          <text x="83" y="50" fill="#071b42" fontSize="12" fontWeight="600">SME capacity</text>
          <g fill="#536a86" textAnchor="middle" fontSize="9">
            {["M", "T", "W", "T", "F"].map((day, i) => (
              <text key={i} x={99 + i * 32} y="81">{day}</text>
            ))}
          </g>
          {capacity.map((row, i) =>
            row.map((booked, j) => (
              <rect
                key={`${i}-${j}`}
                x={86 + j * 32}
                y={87 + i * 20}
                width="26"
                height="14"
                rx="3"
                fill={booked ? "#9ec5ef" : "#edf3fa"}
              />
            ))
          )}
          <rect x="150" y="86" width="26" height="56" rx="4" fill="none" stroke="#1559a6" strokeWidth="2" />
          <rect x="217" y="126" width="90" height="26" rx="5" fill="#1559a6" />
          <text x="262" y="143" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="600">At capacity</text>
        </>
      )}
      {kind !== "support" && kind !== "cutover" && kind !== "capacity" && <InsightCoverArt kind={kind} />}
    </svg>
  );
}
