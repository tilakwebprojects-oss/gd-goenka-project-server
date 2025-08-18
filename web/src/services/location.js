import axios from "./axios";

export default class LocationService {
    static async state() {
        return await axios.get("/location/list-states");
    }

    static async city(stateId){
        return await axios.get("/location/list-cities",{params:{stateId}});

   
    }
};