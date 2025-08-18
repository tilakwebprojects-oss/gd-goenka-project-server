import axios from "./axios";

export default class productService {

    static getProduct(data) {
        return axios.get('/aboutus/list', { params: data });
    }

    static getProductDetail(slug) {
        return axios.get(`/aboutus/details/${slug}`);
    }

}