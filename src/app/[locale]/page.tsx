import { Suspense } from "react";
import Hero from "@/components/home/Hero";
import Promo from "@/components/home/Promo";
import Stay from "@/components/home/Stay";
import Water from "@/components/home/Water";
import Near from "@/components/home/Near";
import Kitchen from "@/components/home/Kitchen";
import Grounds from "@/components/home/Grounds";
import Owner from "@/components/home/Owner";
import Road from "@/components/home/Road";

export default function HomePage() {
  return (
    <>
      <Suspense>
        <Hero />
      </Suspense>
      <Promo />
      <Suspense>
        <Stay />
      </Suspense>
      <Water />
      <Near />
      <Kitchen />
      <Grounds />
      <Owner />
      <Road />
    </>
  );
}
