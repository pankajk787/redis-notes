import Redis from 'ioredis';

const redis = new Redis();
const channel = 'notifications';
const totalMessages = 5;
let sentCount = 0;

console.log(`Publishing ${totalMessages} messages to channel '${channel}' every 10 seconds...`);

const interval = setInterval(async () => {
  sentCount += 1;
  const message = `Message ${sentCount} at ${new Date().toISOString()}`;

  try {
    await redis.publish(channel, message);
    console.log(`Published: ${message}`);
  } catch (error) {
    console.error('Publish error:', error);
  }

  if (sentCount >= totalMessages) {
    clearInterval(interval);
    await redis.quit();
    console.log('Publisher finished and disconnected.');
  }
}, 10_000);
