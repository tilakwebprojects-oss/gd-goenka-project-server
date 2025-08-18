import axios from "./axios";

export default class StateCityService {
    static async stateList(){
        return await axios.get("/location/list-states");
    };

    static async cityList(stateId){
        return await axios.get(`/location/list-cities/${stateId}`);
    };
}