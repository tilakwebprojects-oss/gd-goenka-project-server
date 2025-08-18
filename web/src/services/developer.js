import axios from "./axios";

export default class Service {

    static get(data) {
        return axios.get('developer/list', { params: data });
    }
    
    static detail(slug) {
        return axios.get(`developer/details/${slug}`);
    }
  
   
}