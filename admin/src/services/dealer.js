import axios from "../utils/axios";

export default class service {

    static baseURL = 'user';

    static list(data) {
        return axios.get(this.baseURL + '/list-dealer', { params: data });
    }
    static save(data, query) {
        return axios.post(this.baseURL + "/save-dealer", data, { params: query });
    }
    static delete(id) {
        return axios.post(this.baseURL + '/delete-dealer', { ids: id });
    }
    static details(id) {
        return axios.get(this.baseURL + '/details-dealer/' + id);
    }
    static generateNextCRZNumber() {
        return axios.get(this.baseURL + '/get-next-crz-no');
    }
}