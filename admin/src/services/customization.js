import axios from "../utils/axios";

export default class service {

    static baseURL = 'customization';

    static list(data) {
        return axios.get(this.baseURL + '/home/list', { params: data });
    }
    static save(data, query) {
        return axios.post(this.baseURL + '/home/save', data, { params: query });
    }
    static delete(id) {
        return axios.post(this.baseURL + '/home/delete', { ids: id });
    }
    static details(id) {
        return axios.post(this.baseURL + '/home/details', { ids: id });
    }

}
