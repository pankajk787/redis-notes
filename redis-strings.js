import { redisClient } from "./client.js";

async function main() {
    // await redisClient.set("msg:1", "Hello from Node.js");
    // await redisClient.expire("msg:1", 15) // ttl is 15 seconds - After 15 seconds it will be removed and get will return null 

    const result = await redisClient.get("msg:1");
    console.log("msg:1 -> ", result);



    // ===============================
    await redisClient.set("user:1", "Pankaj");
    console.log("Result user:1 -> ", await redisClient.get("user:1"))
    await redisClient.set("user:2", "John", "EX", 300); // ttl (in seconds) set to 5 minutes
    console.log("Result user:2 -> ", await redisClient.get("user:2"))
    await redisClient.set("user:3", "Smith", "PX", 300000) // ttl (in miliseconds) set to 5 minutes
    console.log("Result user:3 -> ", await redisClient.get("user:3"))
    await redisClient.set("user:2", "Johnathan", "KEEPTTL");
    console.log("Result user:2 -> ", await redisClient.get("user:2"))


    const tomorrowMidNight = new Date();
    tomorrowMidNight.setDate(tomorrowMidNight.getDate() + 1);
    tomorrowMidNight.setHours(0, 0, 0, 0);
    await redisClient.set("offer-valid", "true" , "EXAT", tomorrowMidNight.getTime() / 1000 ); // Exact timestamps in seconds
    console.log("Result offer-valid -> ", await redisClient.get("offer-valid"))
    await redisClient.set("offer-valid-ms", "true", "PXAT", tomorrowMidNight.getTime())
    console.log("Result offer-valid-ms -> ", await redisClient.get("offer-valid-ms"))

    await redisClient.set("user:5", "Emily", "NX") // Set key if does not exist
    console.log("Result user -> user:5", await redisClient.get("user:5"))
    await redisClient.set("user:3", "Johnson", "XX") // Set key if exists
    console.log("Result user:3 -> ", await redisClient.get("user:3"))

}

main().catch((err) => {
    console.error(err);
    redisClient.quit();
});