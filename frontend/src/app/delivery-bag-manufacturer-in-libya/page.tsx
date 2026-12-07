import LocationLandingPage from "@/components/LocationLandingPage";
import { buildLocationMetadata, libyaDelivery } from "@/lib/location-pages";

export const metadata = buildLocationMetadata(libyaDelivery);

export default function LibyaDeliveryBagPage() {
  return <LocationLandingPage data={libyaDelivery} />;
}