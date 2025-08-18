import axios from "../utils/axios";

export default class serviceBiddingCar {

    static baseURL = 'dealer-car';

    static list(data) {
        return axios.get(this.baseURL + '/list', { params: data });
    }
    static details(id) {
        return axios.post(this.baseURL + '/details-dealer', { ids: id });
    }

}






