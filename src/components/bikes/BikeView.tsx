"use client";

import { useState } from "react";
import type { Bike } from "@/data/bikes";
import ProductGallery from "@/components/product/ProductGallery";
import DetailTabs from "@/components/product/DetailTabs";
import BikeSummary from "./BikeSummary";
import BikeSpecs from "./BikeSpecs";

type TabId = "specs";

// Trek bike page body, laid out like the shop's ProductView: gallery + summary, then the Specifications tab
export default function BikeView({ bike }: { bike: Bike }) {
  const [tab, setTab] = useState<TabId>("specs");

  return (
    <>
      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery images={bike.images.map((p) => p.src)} name={`Trek ${bike.name}`} />
        <BikeSummary bike={bike} />
      </div>
      <div className="mt-[clamp(64px,8vw,100px)]">
        <DetailTabs
          active={tab}
          onChange={setTab}
          tabs={[
            { id: "specs", label: "Specifications", panel: <BikeSpecs bike={bike} /> },
          ]}
        />
      </div>
    </>
  );
}

