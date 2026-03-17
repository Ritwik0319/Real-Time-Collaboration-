import { createClient } from 'redis';
import dotenv from 'dotenv';
dotenv.config();

const redisClient = createClient({
  socket: {
    host: process.env.REDIS_HOST || 'localhost',
    port: process.env.REDIS_PORT || 6379,
    reconnectStrategy: false,
  }
});

redisClient.on('error', (err) => {
    // Only log briefly instead of full stack traces
    console.log(`Redis Client Error: ${err.message}`);
});

let isRedisConnected = false;

export const connectRedis = async () => {
    if(!isRedisConnected){
        try {
            await redisClient.connect();
            isRedisConnected = true;
            console.log('Redis Connected');
        } catch (error) {
            console.error('Redis Connection Fallback: Are you sure Redis is running?', error.message);
        }
    }
}

export default redisClient;
