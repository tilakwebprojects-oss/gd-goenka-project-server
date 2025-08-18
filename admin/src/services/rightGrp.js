import axios from "../utils/axios";

export default class serviceRightGrp {

    static baseURL = 'right-group';

    static list(data) {
        return axios.get(this.baseURL + '/list', { params: data });
    }
    static listWithRights(data) {
        return axios.get(this.baseURL + '/list-with-rights', { params: data });
    }
    static save(data, query) {
        return axios.post(this.baseURL + "/save", data, { params: query });
    }
    static delete(id) {
        return axios.post(this.baseURL + '/delete', { ids: id });
    }
}