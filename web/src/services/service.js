import axios from "./axios";

export default class Service {

    static async list(query = {}) {
        return await axios.get('/services/list', { params: query })
    }



    static async detail(slug) {
        return await axios.get(`/services/details/${slug}`);
    }


}