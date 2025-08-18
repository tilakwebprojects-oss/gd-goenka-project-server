import axios from "../utils/axiosShipRocket";

export default class service {

    static baseURL = 'auth';

    static login(data, query) {
        return axios.post(this.baseURL + "/login", data);
    }
  

}
