import LocationLandingPage from "@/components/LocationLandingPage";
import { buildLocationMetadata, omanTote } from "@/lib/location-pages";

export const metadata = buildLocationMetadata(omanTote);

export default function OmanToteBagPage() {
  return <LocationLandingPage data={omanTote} />;
}