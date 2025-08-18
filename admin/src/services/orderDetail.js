import axios from "../utils/axios";

export default class service {

    static baseURL = '';

    static list(data) {
        return axios.get("ecommerce/order/orderDetail/list", { params: data });
    }
    static details(id) {
        return axios.get('ecommerce/order/orderDetail/detail/:_id' + id);
    }
}