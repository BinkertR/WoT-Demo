import { Servient } from "@node-wot/core";
import { HttpClientFactory, HttpsClientFactory } from "@node-wot/binding-http";
import * as fs from 'fs';



async function main() {    
    // Init Client with credentials
    const servient = new Servient();

    let username = "test";
    let password = "test";
    servient.addCredentials({
        "urn:dev:ops:deviceID":{
            "username": username,
            "password": password
        },
        "urn:dev:ops:32473-sensehat-001":{
            "username": username,
            "password": password
        },
        
    });

    servient.addClientFactory(new HttpsClientFactory({ allowSelfSigned: true }));

    const woT = await servient.start();
    console.log("WoT started successfully.");
    // Thing Specific Logic

    // Lamp1
    // Get Thing descriptionand load credentials
    const hueTD = JSON.parse(fs.readFileSync('light1.td.json', 'utf8'));    
    // Consume the Thing
    const thing = await woT.consume(hueTD);

    let state = await thing.invokeAction("setState", {
        on: true,
        bri: 50,
    })


    // --------------------------------
    // SenseHat
    // Load Thing description
    const senseHatTD = JSON.parse(fs.readFileSync('senseHat1.td.json', 'utf8'));    
    const senseHat = await woT.consume(senseHatTD);
    
    // Get temperature
    const temp = await senseHat.readProperty("temperature");
    let tempVal = await temp.value() as number;
    console.log("Temperature:", tempVal, typeof tempVal);
    let tempStr = String(tempVal);

    // Build a scrolling string that lasts 10 seconds
    const scrollSpeed = 0.2083 // seconds paused between pixels. (8 pixels wide) -> 10 s for 2 vals

    // Send temperature to LED display
    const messageConfig = {
        textString : tempStr,
        scrollSpeed : scrollSpeed
    };
    console.log("Sending temperature to display:", tempStr);
    senseHat.invokeAction("showMessage", messageConfig);
    await sleep(10000);
    await senseHat.invokeAction("clear");

}

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


main()