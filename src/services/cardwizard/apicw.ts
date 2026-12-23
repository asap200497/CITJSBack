import axios from 'axios'
import https from 'https';

export const apicw = axios.create({
    baseURL: process.env.CWAPI, //  "https://win-mho171op77a:444/api",
    httpsAgent: new https.Agent({
        rejectUnauthorized: false
    }),
    // headers: {
    //     "Content-Type": "application/json",
    // }

}

)

