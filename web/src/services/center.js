import axios from "./axios";

export default class CenterService{
    static async list(query){
        return axios.get("/center/list",{params:query});
    }

    static async listForForm(query){
         return axios.get("/center/list-form", {
        params: { ...query, nowOpen: true },
     });
    }

    static async detail(slug){
        return axios.get(`/center/details/${slug}`);
    }
}