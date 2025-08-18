import axios from "./axios";

export default class Service {
    static list() {
        return axios.get(`/contactus/list`);
    }
   
}