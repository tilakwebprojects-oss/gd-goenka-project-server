import axios from "../utils/axios";

export default class service {

    static baseURL = 'property';

    static list(data) {
        return axios.get(this.baseURL + '/list', { params: data });
    }
    static save(data, query) {
        return axios.post(this.baseURL + "/save", data, { params: query });
    }
    static delete(id) {
        return axios.post(this.baseURL + '/delete', { ids: id });
    }
    static duplicate(id) {
        return axios.post(this.baseURL + '/duplicate', { _id: id });
    }
    static details(id) {
        return axios.post(this.baseURL + '/details', { ids: id });
    }
    static saveFromCSVUrl(data) {
        return axios.post(this.baseURL + "/csv-upload", data);
    }
    static export(data) {
        return axios.get(this.baseURL + '/export-products', { params: data });
    }

}