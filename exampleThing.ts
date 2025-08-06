import { Servient } from "@node-wot/core";
import { HttpServer } from "@node-wot/binding-http";
import { CoapServer } from "@node-wot/binding-coap";


async function main() {
    const td = require("./AC.tm.json");


    const servient = new Servient();
    servient.addServer(new HttpServer({ port: 8085 }));
    servient.addServer(new CoapServer({ port: 5683 }));

    const woT = await servient.start();
    console.log("WoT started successfully.");
    const exposedThing = await woT.produce(td);
    let temp = 22.5; // Initial temperature value

    exposedThing.setPropertyReadHandler("temperature", async () => {
        console.log("Reading temperature property");
        return temp; // Simulated temperature value
    });

    exposedThing.setPropertyWriteHandler("temperature", async (params) => {
        let value = await params.value();
        console.log("Setting temperature to", value);
        return undefined; // Simulated response
    });

    exposedThing.setActionHandler("increment", async (params) => {
        let value = await params.value() as number;        
        temp += value; // Increment the temperature;
        console.log("Incrementing temperature by", value, "new temperature:", temp);
        return undefined // Simulated response
    });

    exposedThing.setActionHandler("decrement", async (params) => {
        let value = await params.value() as number;
        temp -= value; // Decrement the temperature
        console.log("Decrementing temperature by", value, "new temperature:", temp);
        return undefined // Simulated response
    });

    // exposedThing.setActionHandler("setArray", async (params) => {
    //     let value: number[] = await params.value() as number[];
    //     console.log("Setting temperature array to", value);
    //     console.log("First element:", value[0]);
    //     return undefined // Simulated response
    // });

    exposedThing.expose()
    console.log("Thing exposed successfully.");


}

main()


