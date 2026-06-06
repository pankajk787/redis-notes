import Redis from 'ioredis';

const redis = new Redis();
const channel = 'notifications';

redis.subscribe(channel, (err, count) => {
  if (err) {
    console.error('Subscribe error:', err);
    return;
  }

  console.log(`Subscribed to ${channel}. Listening for messages...`);
});

redis.on('message', (receivedChannel, message) => {
  if (receivedChannel === channel) {
    console.log(`Received on ${channel}: ${message}`);
  }
});

