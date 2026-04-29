const {createClient} = require('redis');

const client = createClient({
    url: 'redis://127.0.0.1:6379'
});

client.on('error' , (err) => console.error('Redis Client Error', err));

async function start(){
    await client.connect();
    console.log('Connected to Redis');

    await client.set("name", "Raghav");
    const value = await client.get("name");

    console.log('Value for key "name":', value);

    await client.lPush("tasks", "learn redis");
    await client.lPush("tasks", "build a project");

    const tasks = await client.lRange("tasks", 0, -1);
    console.log('Tasks:', tasks);

    const length  = await client.lLen("tasks");
    console.log('Length of tasks list:', length);

   await client.del("tasks");
   console.log('Deleted tasks list');
   
    const length2  = await client.lLen("tasks");
   console.log('Length of tasks list:', length2);
}

start(); 

async function getUser(userId){
    const catchedKey = `user:${userId}`;
    const cachedData = await client.get(catchedKey);

    if(cachedData){
        console.log('Cache hit');
        return JSON.parse(cachedData);
    }
    console.log('Cache miss-fetching from database');


    const user = {id:userId, name:"Raghav"};

    await client.set(catchedKey, JSON.stringify(user), {
        EX: 60
    });
    return user;
}