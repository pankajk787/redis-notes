import { redisClient as redis } from "./client.js";

async function main() {
    await redis.lpush("bikes:repairs", "bike1");
    await redis.lpush("bikes:repairs", "bike2");
    await redis.lpush("bikes:repairs", "bike3");

    console.log("bikes:repairs", await redis.lrange("bikes:repairs", 0, 2));

    await redis.rpush("bikes:completed", "bike-c-1");
    await redis.rpush("bikes:completed", "bike-c-2");
    await redis.rpush("bikes:completed", "bike-c-3");

    console.log("bikes:completed", await redis.lrange("bikes:completed", 0, 2));
    
    const popresult = await redis.lpop("bikes:repairs");
    console.log({popresult});
    console.log("bikes:repairs", await redis.lrange("bikes:repairs", 0, 2));
    
    const popresultr = await redis.rpop("bikes:completed");
    console.log({popresultr});
    console.log("bikes:completed", await redis.lrange("bikes:completed", 0, 2));

    console.log("Length: ", await redis.llen("bikes:repairs"));

    // LTRIM
    await redis.lpush("top5posts", "post1", "post2", "post3", "post4", "post5", "post6");
    const trimmed = await redis.ltrim("top5posts", 0, 4)
    console.log("Trimmed:", trimmed);
    console.log("After trim: ", await redis.lrange("top5posts", 0, -1))

    await redis.rpush("posts", "postX");
    const trimmed2 = await redis.ltrim("top5posts", 0, 4)
    console.log("Trimmed:", trimmed2);

    
    // BRPOP

    await redis.lpush("messages", "msg1", "msg2", "msg3");
    for(let i =0; i<3; i++) {
        const r = await redis.rpop("messages");
        console.log("Popped: ", r);
    }
    
    const brpop = await redis.brpop("messages", 100);
    console.log("Result brpop:", brpop)
    // I will push manually in redis before 100 seconds and check the log here
}

main().catch((err) => {
    console.error(err);
    redisClient.quit();
});