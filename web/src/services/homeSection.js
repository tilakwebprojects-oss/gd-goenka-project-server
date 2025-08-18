import axios from "./axios";

export default class Service {

    static Property(data) {
        return axios.get('type/list-parents-with-header', { params: data });
    }

    static Blog(data) {
        return axios.get('blog/list-section', { params: data });
    }


    static Team(data) {
        return axios.get('team/list-for-section', { params: data });
    }

    

    
}

