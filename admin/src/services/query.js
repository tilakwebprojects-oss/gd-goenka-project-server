import axios from "../utils/axios";

export default class service {
    static list(data) {
        return axios.get("query/list",{ params: data });
    }
    static meetingList(data) {
        return axios.get("meeting/list",{ params: data });
    }
    static delete(id) {
        return axios.post("query/delete",{ ids: id });
    }
    static meetingDelete(id) {
        return axios.post("meeting/delete",{ ids: id });
    }
}

