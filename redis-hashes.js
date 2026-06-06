import { redisClient } from "./client.js";

async function main() {
    await redisClient.hset("bike:1", {
        model: "Splendor Plus",
        brand: "Hero",
        type: "Commuter",
        price: "85000"
    });
    const bike1model = await redisClient.hget("bike:1", "model");
    console.log("bike:1 model: ", bike1model);

    const bike1modelandprice = await redisClient.hmget("bike:1", ["model", "price"]);
    console.log("bike:1 model & price: ", bike1modelandprice);

    const allinhash = await redisClient.hgetall("bike:1");
    console.log("All in hash:", allinhash);

    const allkeys = await redisClient.hkeys("bike:1");
    console.log("All keys:", allkeys);

    const isModelExists = await redisClient.hexists("bike:1", "model");
    console.log("isModelExists: ", isModelExists)
    const isSoldExists = await redisClient.hexists("bike:1", "sold");
    console.log("isSoldExists: ", isSoldExists);

    await redisClient.hincrby("bike:1", "price", 1000);
    const bike1Price = await redisClient.hget("bike:1", "price");
    
    await redisClient.hincrby("bike:1", "sold", 1); // for the key which is not present , 0 will be taken by default and then incremented by 1
    const bike1SoldCount = await redisClient.hget("bike:1", "sold");

    // Delete keys
    await redisClient.hdel("bike:1", "type")
    // for multiple field delete pas ararrya of field names
    console.log("All in hash:", await redisClient.hgetall("bike:1"));
}

main().catch((err) => {
    console.error(err);
    redisClient.quit();
});