import { TrustBanner } from "@/components/home/trust-banner";
import { HeroSlider } from "@/components/home/hero-slider";
import { FlashDeals } from "@/components/home/flash-deals";
import { InterestDiscovery } from "@/components/home/interest-discovery";
import { MissionAssurance } from "@/components/home/mission-assurance";
import { AppPromo } from "@/components/home/app-promo";

export default function HomePage() {
  return (
    <>
      <TrustBanner />
      <HeroSlider />
      <FlashDeals />
      <InterestDiscovery />
      <MissionAssurance />
      {/* <AppPromo /> */}
    </>
  );
}
