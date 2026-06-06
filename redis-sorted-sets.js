import { redisClient } from "./client.js";

function pairsFromWithScores(arr) {
    const out = [];
    for (let i = 0; i < arr.length; i += 2) {
        out.push({ member: arr[i], score: parseFloat(arr[i + 1]) });
    }
    return out;
}

async function main() {
    // ZADD - Add singlemember with score (ioredis signature: key, score, member)
    const addedSingle = await redisClient.zadd("perf:score", 100, "user:1");
    console.log("Added user:1 with score 100 (zadd returned):", addedSingle);

    // ZADD - Add multiple members (ioredis accepts score, member, score, member...)
    const addedMultiple = await redisClient.zadd(
        "perf:score",
        85,
        "user:2",
        92,
        "user:3",
        78,
        "user:4",
        95,
        "user:5"
    );
    console.log("Added multiple users (zadd returned):", addedMultiple);

    // ZRANGE - Get all members in range
    const allMembers = await redisClient.zrange("perf:score", 0, -1);
    console.log("All members (sorted by score):", allMembers);

    // ZRANGE WITHSCORES - Get members with scores (ioredis returns flat array)
    const rawWithScores = await redisClient.zrange("perf:score", 0, -1, "WITHSCORES");
    console.log("Members with scores (raw):", rawWithScores);
    console.log("Members with scores (parsed):", pairsFromWithScores(rawWithScores));

    // ZREVRANGE - Get members in reverse order (highest scores first)
    const rawRev = await redisClient.zrevrange("perf:score", 0, -1, "WITHSCORES");
    console.log("Members in reverse order (raw):", rawRev);
    console.log("Members in reverse order (parsed):", pairsFromWithScores(rawRev));

    // ZCARD - Get cardinality (number of elements)
    const cardinality = await redisClient.zcard("perf:score");
    console.log("Cardinality:", cardinality);

    // ZCOUNT - Count members in score range
    const countInRange = await redisClient.zcount("perf:score", 80, 95);
    console.log("Members with score between 80 and 95:", countInRange);

    // ZINCRBY - Increment score
    const newScore = await redisClient.zincrby("perf:score", 5, "user:2");
    console.log("User:2 new score after incrementing by 5:", newScore);

    // ZRANK - Get rank (position) of member
    const rank = await redisClient.zrank("perf:score", "user:2");
    console.log("Rank of user:2 (0-indexed, lowest score):", rank);

    // Show updated members with scores
    const updatedRaw = await redisClient.zrange("perf:score", 0, -1, "WITHSCORES");
    console.log("Updated members with scores (parsed):", pairsFromWithScores(updatedRaw));

    // ZPOPMAX - Remove and return member with highest score
    const poppedMax = await redisClient.zpopmax("perf:score");
    console.log("Popped max (highest score) raw:", poppedMax);
    if (poppedMax && poppedMax.length) console.log("Popped max (parsed):", pairsFromWithScores(poppedMax));

    // ZPOPMIN - Remove and return member with lowest score
    const poppedMin = await redisClient.zpopmin("perf:score");
    console.log("Popped min (lowest score) raw:", poppedMin);
    if (poppedMin && poppedMin.length) console.log("Popped min (parsed):", pairsFromWithScores(poppedMin));

    // Show remaining members
    const remainingRaw = await redisClient.zrange("perf:score", 0, -1, "WITHSCORES");
    console.log("Remaining members:", pairsFromWithScores(remainingRaw));

    // ZREM - Remove specific member
    const removed = await redisClient.zrem("perf:score", "user:3");
    console.log("Removed user:3 (zrem returned):", removed);

    // Final members
    const finalRaw = await redisClient.zrange("perf:score", 0, -1, "WITHSCORES");
    console.log("Final members:", pairsFromWithScores(finalRaw));

    // quit client when done
    redisClient.quit();
}

main().catch((err) => {
    console.error(err);
    redisClient.quit();
});