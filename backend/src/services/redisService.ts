import { createClient } from 'redis';


if (!process.env.REDIS_PASS) {
  throw new Error("REDIS_PASS is missing in .env");
}



 const client = createClient({
  username: 'default',
  password: process.env.REDIS_PASS,
  socket: {
    host: 'walk-crowd-road-35304.db.redis.io',
    port: 19447
  }
});


export async function initRedis() {

  client.on('error', err => console.log('Redis Client Error', err));

  try {
    if (!client.isOpen) {
    await client.connect();
    console.log("Redis Connected");
  }
  else{
    console.log("Redis Already connected")
  }
  }
    

  catch (error: any) {
    console.log("Redis failed to connect", error.message);
  }


}


export default client;




