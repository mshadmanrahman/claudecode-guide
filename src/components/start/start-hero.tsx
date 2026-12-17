import { StartJobPicker } from "@/components/start/start-job-picker";

// Static step-0 content for /start. StartFlow reads search params, so the
// server HTML only contains its Suspense fallback; rendering the job picker
// here gives crawlers the h1, the intro and the job links without JavaScript.
export function StartHero() {
  return (
    <main className="flex min-h-screen flex-col">
      <StartJobPicker />
    </main>
  );
}
