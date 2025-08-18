import axios from "./axios";

export default class Service {

    static list(data) {
        return axios.get('property/top-places', { params: data });
    }



    // State API:

    static listState(data) {
        return axios.get('location/list-states', { params: data });
    }
    static listCities(data) {
        return axios.get('location/list-cities', { params: data });
    }
}

