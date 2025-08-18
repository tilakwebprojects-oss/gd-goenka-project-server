
import axios from "./axios";

export default class Service {
    static save(data) {
        return axios.post(`/subscription/save`, data);
    }



}

