import axios from "../utils/axios";

export default class service {

    

    static list(data) {
        return axios.get("news-letter/list",{ params: data });
    }
    static delete(id) {
        return axios.post("news-letter/delete",{ id: id });
    }
}

