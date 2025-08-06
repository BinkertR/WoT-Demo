import { Servient } from "@node-wot/core";
import { HttpClientFactory, HttpsClientFactory } from "@node-wot/binding-http";
import * as fs from 'fs';



async function main() {
    const servient = new Servient();
    servient.addClientFactory(new HttpClientFactory());
    const woT = await servient.start();
    
    // Thing Specific Logic

    // Get Thing Description
    const td = await woT.requestThingDescription("http://localhost:8085/ac");
    // Consume the Thing
    const thing = await woT.consume(td);

    // read property temperature
    const temp = await thing.readProperty("temperature");
    let tempVal = await temp.value() as number;
    console.log("Temperature:", tempVal, typeof tempVal);

    // Increment temperature
    await sleep(3000); // Wait for 3 seconds
    console.log("Incrementing temperature by 1");
    await thing.invokeAction("increment", 1);

    // Read temperature again
    const newTemp = await thing.readProperty("temperature");
    let newTempVal = await newTemp.value() as number;
    console.log("New Temperature:", newTempVal, typeof newTempVal);


}

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


main()