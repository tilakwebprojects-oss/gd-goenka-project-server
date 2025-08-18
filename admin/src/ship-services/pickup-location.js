import axios from "../utils/axiosShipRocket";

export default class PickupService {

    static baseURL = 'settings/company/';

    static listAllPickupLocations() {
        return axios.get(this.baseURL + 'pickup');
    }
   

}
