import { Suspense } from "react";
import EventPage from "@/components/Event/EventPage";

function Page() {
  return (
    <div>
      <Suspense>
        <EventPage />
      </Suspense>
    </div>
  );
}
export default Page;
