import "dotenv/config";

import { getAuthenticatedUser } from "./src/github.js";
import { syncFollowers } from "./src/followerManager.js";

async function main() {
  try {
    console.log("\n🚀 GitHub Auto Follow Manager\n");

    const user = await getAuthenticatedUser();

    console.log(`✅ Connected as: ${user.login}`);

    if (
      user.login.toLowerCase() !== process.env.GITHUB_USERNAME?.toLowerCase()
    ) {
      throw new Error("GitHub username does not match .env");
    }

    await syncFollowers();
  } catch (error) {
    console.error("\n❌ Synchronization failed:", error.message);
    process.exitCode = 1;
  }
}

main();
