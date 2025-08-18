import axios from "./axios";

export default class productService {

    static getProduct(data) {
        return axios.get('career-category/list', { params: data });
    }
    
    static getProductDetail(slug) {
        return axios.get(`career-category/details/${slug}`);
    }

    static save(data) {
        return axios.post(`career-application/save`,data);
    }
   
}