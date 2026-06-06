import { redisClient } from "./client.js";

async function main() {
    await redisClient.sadd("bikes:racing", "bike:1")
    await redisClient.sadd("bikes:racing", "bike:2")
    await redisClient.sadd("bikes:racing", "bike:1") // dublicate - will not be stored again
    await redisClient.sadd("bikes:racing", "bike:3")

    const racingBikes = await redisClient.smembers("bikes:racing");
    console.log("Racing bikes: ", racingBikes);

    const isMemberBike2 = await redisClient.sismember("bikes:racing", "bike:2");
    console.log({isMemberBike2})
    const isMemberBike4 = await redisClient.sismember("bikes:racing", "bike:4")
    console.log({isMemberBike4})

    const cardinality = await redisClient.scard("bikes:racing");
    console.log({ cardinality });

    await redisClient.srem("bikes:racing", "bike:1"); // Can remove multiple

    console.log("Members:", await redisClient.smembers("bikes:racing"))
    
    await redisClient.sadd("bikes:racing", "bike:4")
    await redisClient.sadd("bikes:racing", "bike:5")
    console.log("Members:", await redisClient.smembers("bikes:racing"))
    
    const popped = await redisClient.spop("bikes:racing");
    console.log("Popped: ", popped);
    
    console.log("Members:", await redisClient.smembers("bikes:racing"))
}

main().catch((err) => {
    console.error(err);
    redisClient.quit();
});