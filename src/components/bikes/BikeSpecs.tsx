import type { Bike, BikeSpecs as Specs, SpecValue } from "@/data/bikes";

type Row = { label: string; key: keyof Specs };

// Spec groups in the order Trek lists them; rows Trek doesn't list (null) are left out
const groups: { title: string; rows: Row[]; electricOnly?: boolean }[] = [
  { title: "Frameset", rows: [{ label: "Frame", key: "frame" }, { label: "Fork", key: "fork" }, { label: "Shock", key: "shock" }] },
  {
    title: "E-system",
    electricOnly: true,
    rows: [
      { label: "Motor", key: "motor" },
      { label: "Battery", key: "battery" },
      { label: "E-bike class", key: "eBikeClass" },
      { label: "Max assist speed", key: "maxAssistSpeed" },
    ],
  },
  {
    title: "Drivetrain",
    rows: [
      { label: "Shifter", key: "shifter" },
      { label: "Front derailleur", key: "frontDerailleur" },
      { label: "Rear derailleur", key: "rearDerailleur" },
      { label: "Crank", key: "crank" },
      { label: "Chainring", key: "chainring" },
      { label: "Cassette", key: "cassette" },
      { label: "Chain", key: "chain" },
    ],
  },
  {
    title: "Wheels & tyres",
    rows: [
      { label: "Front wheel", key: "wheelFront" },
      { label: "Rear wheel", key: "wheelRear" },
      { label: "Rims", key: "rim" },
      { label: "Tyres", key: "tires" },
    ],
  },
  { title: "Brakes", rows: [{ label: "Brakes", key: "brakes" }, { label: "Brake rotors", key: "brakeRotor" }] },
  { title: "Weight", rows: [{ label: "Weight", key: "weight" }] },
];

function Value({ value }: { value: Exclude<SpecValue, null> }) {
  if (typeof value === "string") return <>{value}</>;
  // Differs by frame size: one line per size group
  return (
    <ul className="space-y-2">
      {value.map((v, i) => (
        <li key={i}>
          <span className="uppercase mr-2 text-[10px] font-semibold text-black">Size {v.sizes}</span>
          {v.value}
        </li>
      ))}
    </ul>
  );
}

// Full specification, grouped like Trek's spec sheet, in the same table style as the shop's "Additional information" tab
export default function BikeSpecs({ bike }: { bike: Bike }) {
  const isElectric = bike.category === "Electric";
  return (
    <div className="max-w-3xl space-y-10">
      {groups
        .filter((g) => !g.electricOnly || isElectric)
        .map((g) => {
          const rows = g.rows.filter((r) => bike.specs[r.key] != null);
          if (!rows.length) return null;
          return (
            <table key={g.title} className="w-full text-left text-[14px]">
              <caption className="uppercase mb-3 text-left text-[14px] font-semibold">{g.title}</caption>
              <tbody className="divide-y divide-neutral-200 border-y border-neutral-200">
                {rows.map((r) => (
                  <tr key={r.key}>
                    <th scope="row" className="uppercase w-1/3 py-4 pr-6 align-top font-semibold">
                      {r.label}
                    </th>
                    <td className="py-4 font-sans text-[14px] leading-6 text-neutral-600">
                      <Value value={bike.specs[r.key]!} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          );
        })}
      <p className="font-sans text-[14px] leading-5 text-muted">
        Specs, sizes and colours from{" "}
        <a href={bike.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline transition-colors hover:text-accent">
          trekbikes.com
        </a>{" "}
        (US), checked {bike.lastUpdated}. Trek may change specifications without notice; parts can differ between sizes as listed.
      </p>
    </div>
  );
}
