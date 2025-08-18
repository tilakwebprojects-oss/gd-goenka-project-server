import axios from "../utils/axiosShipRocket";

export default class ShipOrderService {

    static baseURL = 'orders/create/adhoc';

    static placeOrder(data) {
        return axios.post(this.baseURL, data);
    }
    static trackOrder(data) {
        return axios.get("courier/track", { params: data });
    }
   

}
