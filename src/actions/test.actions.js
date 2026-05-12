import axios from "axios"
import fetchUtil from "../util/fetch.util"

const url = "test"

export const getTestData = () => {
    const method = "GET"
    const path = url
    return fetchUtil(method, path)
}

export const getAxiosTestData = () => {
    return axios
        .get("http://localhost:4000/test")
        .then(({ data }) => data)
}


export const getFetchTestData = () => {
    return fetch("http://localhost:4000/test", {
        headers: {
            Accept: "application/json",
            "Cache-Control": "no-cache",
        },
    }).then(async (response) => {
        const data = await response.json()
        if (!response.ok) {
            const error = new Error(data?.message || `HTTP ${response.status}`)
            error.status = response.status
            error.data = data
            throw error
        }
        return data
    })
}