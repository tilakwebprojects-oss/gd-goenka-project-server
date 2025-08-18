import axios from "./axios";

export default class Service {
    static save(data) {
        return axios.post(`/query/save`, data);
    }

    static savePropertyForm(data) {
        return axios.post(`/enquiry/save`, data);
    }

}

