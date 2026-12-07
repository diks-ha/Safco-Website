import LocationLandingPage from "@/components/LocationLandingPage";
import { buildLocationMetadata, libyaTote } from "@/lib/location-pages";

export const metadata = buildLocationMetadata(libyaTote);

export default function LibyaToteBagPage() {
  return <LocationLandingPage data={libyaTote} />;
}