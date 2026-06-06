import { redisClient } from "./client.js";

async function main() {
    // GEOADD - add three rentable bike stations
    await redisClient.geoadd(
        "bikes:rentable",
        -122.27652,
        37.805186,
        "station:1",
        -122.2674626,
        37.8062344,
        "station:2",
        -122.2469854,
        37.8104049,
        "station:3"
    );
    console.log("geoadd completed");

    // GEOSEARCH - search within 5 km of the given point
    const within5km = await redisClient.geosearch(
        "bikes:rentable",
        "FROMLONLAT",
        -122.2612767,
        37.7936847,
        "BYRADIUS",
        5,
        "KM"
    );
    console.log("within 5 km:", within5km);

    // GEOSEARCH - search within 1 km (none expected)
    const within1km = await redisClient.geosearch(
        "bikes:rentable",
        "FROMLONLAT",
        -122.2612767,
        37.7936847,
        "BYRADIUS",
        1,
        "KM"
    );
    console.log("within 1 km:", within1km);

    // GEOSEARCH - search within 2 km
    const within2km = await redisClient.geosearch(
        "bikes:rentable",
        "FROMLONLAT",
        -122.2612767,
        37.7936847,
        "BYRADIUS",
        2,
        "KM"
    );
    console.log("within 2 km:", within2km);

    // GEOSEARCH WITHDIST - include distance values
    const withDistance = await redisClient.geosearch(
        "bikes:rentable",
        "FROMLONLAT",
        -122.2612767,
        37.7936847,
        "BYRADIUS",
        3,
        "KM",
        "WITHDIST"
    );
    console.log("with distance:", withDistance);

    // GEOSEARCH WITHDIST ASC - nearest first
    const sortedAsc = await redisClient.geosearch(
        "bikes:rentable",
        "FROMLONLAT",
        -122.2612767,
        37.7936847,
        "BYRADIUS",
        3,
        "KM",
        "WITHDIST",
        "ASC"
    );
    console.log("sorted ASC:", sortedAsc);

    // GEOSEARCH WITHDIST DESC - farthest first
    const sortedDesc = await redisClient.geosearch(
        "bikes:rentable",
        "FROMLONLAT",
        -122.2612767,
        37.7936847,
        "BYRADIUS",
        3,
        "KM",
        "WITHDIST",
        "DESC"
    );
    console.log("sorted DESC:", sortedDesc);

    // GEOSEARCHSTORE - store nearby stations in a new key
    const stored3 = await redisClient.geosearchstore(
        "nearByBikes",
        "bikes:rentable",
        "FROMLONLAT",
        -122.2612767,
        37.7936847,
        "BYRADIUS",
        3,
        "KM"
    );
    console.log("stored within 3 km:", stored3);

    const stored2 = await redisClient.geosearchstore(
        "nearByBikes",
        "bikes:rentable",
        "FROMLONLAT",
        -122.2612767,
        37.7936847,
        "BYRADIUS",
        2,
        "KM"
    );
    console.log("stored within 2 km:", stored2);

    // GEODIST - distance between two stations
    const dist = await redisClient.geodist(
        "bikes:rentable",
        "station:1",
        "station:2",
        "KM"
    );
    console.log("distance station:1 -> station:2:", dist);

    // GEOPOS - get coordinates for station:1 and missing station:4
    const positions = await redisClient.geopos(
        "bikes:rentable",
        "station:1",
        "station:4"
    );
    console.log("positions:", positions);

    redisClient.quit();
}

main().catch((err) => {
    console.error(err);
    redisClient.quit();
});
