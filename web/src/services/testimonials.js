import axios from "./axios";

export default class Service {

    static list(data) {
        return axios.get('/testimonialsSection/list', { params: data });
    }

}