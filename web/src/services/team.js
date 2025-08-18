import axios from "./axios";

export default class productService {

    static getProduct(data) {
        return axios.get('team/list', { params: data });
    }
   
}