import { Client, ClientOptions } from "./client"
import { configHelper } from "./helpers/config"

export const defaultClientOptions: ClientOptions = {
    decryptionConfig: {
        algorithm: "aes-128-cbc",
        key: "e966f70a55402fa221639748d6d7bf24",
        keyEncoding: "hex",
        iv: "e84ad660c4721ae0e84ad660c4721ae0",
        ivEncoding: "hex",
        inputEncoding: "base64"
    }
}

export const apiRoutes = configHelper.api.routes

export class Ditlep {
    readonly client: Client

    constructor() {
        this.client = new Client(defaultClientOptions)
    }
}