import {
  getFollowers,
  getFollowing,
  followUser,
  unfollowUser,
} from "./github.js";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function syncFollowers() {
  console.log("\n🔄 Starting follower synchronization...\n");

  // Fetch both lists before making any changes
  const followers = await getFollowers();
  const following = await getFollowing();

  const followerSet = new Set(
    followers.map((username) => username.toLowerCase()),
  );

  const followingSet = new Set(
    following.map((username) => username.toLowerCase()),
  );

  // Find users who need to be followed
  const toFollow = followers.filter(
    (username) => !followingSet.has(username.toLowerCase()),
  );

  // Find users who need to be unfollowed
  const toUnfollow = following.filter(
    (username) => !followerSet.has(username.toLowerCase()),
  );

  console.log(`👥 Current followers: ${followers.length}`);
  console.log(`➡️ Current following: ${following.length}`);

  console.log(`\n➕ Users to follow: ${toFollow.length}`);
  console.log(`➖ Users to unfollow: ${toUnfollow.length}`);

  let followed = 0;
  let unfollowed = 0;

  // Follow new followers
  for (const username of toFollow) {
    try {
      await followUser(username);
      followed++;

      console.log(`✅ Followed: ${username}`);

      await delay(1500);
    } catch (error) {
      console.error(`❌ Failed to follow ${username}:`, error.message);

      if (/\((403|422|429)\)/.test(error.message)) {
        throw new Error(
          "GitHub restricted further actions. Synchronization stopped.",
        );
      }
    }
  }

  // Unfollow users who no longer follow us
  for (const username of toUnfollow) {
    try {
      await unfollowUser(username);
      unfollowed++;

      console.log(`🔻 Unfollowed: ${username}`);

      await delay(1500);
    } catch (error) {
      console.error(`❌ Failed to unfollow ${username}:`, error.message);

      if (/\((403|422|429)\)/.test(error.message)) {
        throw new Error(
          "GitHub restricted further actions. Synchronization stopped.",
        );
      }
    }
  }

  console.log("\n------------------------------");
  console.log("🎉 Synchronization completed!");
  console.log(`✅ Followed: ${followed}`);
  console.log(`🔻 Unfollowed: ${unfollowed}`);
  console.log("------------------------------\n");
}
