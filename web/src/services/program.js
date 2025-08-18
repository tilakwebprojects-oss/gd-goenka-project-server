import axios from "./axios";

export default class Service {

   



    static async detail(slug) {
        return await axios.get(`/program/details/${slug}`);
    }


}