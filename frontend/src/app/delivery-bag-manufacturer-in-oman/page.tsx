import LocationLandingPage from "@/components/LocationLandingPage";
import { buildLocationMetadata, omanDelivery } from "@/lib/location-pages";

export const metadata = buildLocationMetadata(omanDelivery);

export default function OmanDeliveryBagPage() {
  return <LocationLandingPage data={omanDelivery} />;
}