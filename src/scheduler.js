import cron from "node-cron";
import { syncFollowers } from "./followerManager.js";

let isRunning = false;

export function startScheduler() {
  console.log("⏰ Automatic scheduler started!");
  console.log("🔁 Synchronization interval: 5 minutes\n");

  cron.schedule("*/5 * * * *", async () => {
    if (isRunning) {
      console.log("⏳ Previous synchronization is still running.");
      return;
    }

    isRunning = true;

    try {
      console.log("\n⏰ Scheduled synchronization triggered.");

      await syncFollowers();
    } catch (error) {
      console.error("❌ Scheduled synchronization failed:", error.message);
    } finally {
      isRunning = false;
    }
  });
}
