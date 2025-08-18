import axios from "./axios";

export default class Service {

    static list(data) {
        return axios.get('type/list-parents', { params: data });
    }
}

