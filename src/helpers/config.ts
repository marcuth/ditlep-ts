type Routes = {
    [key: string]: `/${string}`
}

export const configHelper = {
    api: {
        baseUrl: "https://ditlep.com",
        routes: {
            example: "/example"
        } satisfies Routes
    }
}