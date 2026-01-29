import axios, { AxiosInstance } from "axios"
import crypto from "node:crypto"

import { configHelper } from "./helpers/config"

export type DecryptionConfig = {
    algorithm: crypto.CipherCCMTypes | "aes-128-cbc"
    key: string
    keyEncoding: crypto.Encoding
    iv: string
    ivEncoding: crypto.Encoding
    inputEncoding: crypto.Encoding
}

export type ClientOptions = {
    decryptionConfig: DecryptionConfig
}

export type ParamValue = string | number | null | undefined

export type FetchConfig = {
    path: string
    method?: string
    params?: Record<string, ParamValue>
    decrypt?: DecryptionConfig
}

export class Client {
    readonly api: AxiosInstance
    readonly decryptionConfig: DecryptionConfig

    constructor({ decryptionConfig }: ClientOptions) {
        this.decryptionConfig = decryptionConfig

        this.api = axios.create({
            baseURL: configHelper.api.baseUrl
        })
    }

    decryptData<T>(data: any): T {
        const decipher = crypto.createDecipheriv(
            this.decryptionConfig.algorithm,
            Buffer.from(this.decryptionConfig.key, this.decryptionConfig.keyEncoding),
            Buffer.from(this.decryptionConfig.iv, this.decryptionConfig.ivEncoding)
        )

        let decrypted = decipher.update(
            data,
            this.decryptionConfig.inputEncoding,
            "utf8"
        )

        decrypted += decipher.final("utf8")

        return JSON.parse(decrypted) as T
    }

    async fetch<T>({
        path,
        method = "GET",
        params,
        decrypt
    }: FetchConfig): Promise<T> {
        const response = await this.api.request({
            method: method,
            url: path,
            params: params,
        })

        const data = decrypt ? this.decryptData<T>(response.data) : response.data as T

        return data
    }
}