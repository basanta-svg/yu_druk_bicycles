"use client";

import type { ProductDetail } from "@/data/productDetail";
import DetailTabs from "./DetailTabs";

export type TabId = "description" | "info";

type Props = {
  product: ProductDetail;
  active: TabId;
  onChange: (t: TabId) => void;
};

// Description / Additional information — tabs on md+, accordion on mobile
export default function ProductTabs({ product, active, onChange }: Props) {
  return (
    <DetailTabs
      active={active}
      onChange={onChange}
      tabs={[
        {
          id: "description",
          label: "Description",
          panel: (
            <div className="max-w-3xl space-y-4 font-sans text-[14px] leading-7 text-neutral-600">
              {product.description.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
          ),
        },
        {
          id: "info",
          label: "Additional information",
          panel: (
            <table className="w-full max-w-3xl text-left text-[14px]">
              <tbody className="divide-y divide-neutral-200 border-y border-neutral-200">
                {product.specs.map((s) => (
                  <tr key={s.label}>
                    <th scope="row" className="uppercase w-1/3 py-4 pr-6 font-semibold">
                      {s.label}
                    </th>
                    <td className="py-4 font-sans text-[14px] text-neutral-600">{s.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ),
        },
      ]}
    />
  );
}
