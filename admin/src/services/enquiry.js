import axios from "../utils/axios";

export default class service {
    static list(data) {
        return axios.get("enquiry/list",{ params: data });
    }
    static delete(id) {
        return axios.post("enquiry/delete",{ ids: id });
    }
}

