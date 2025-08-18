import axios from "./axios";

export default class Service {

    static save(data) {
        return axios.post('file/save',data);
    }

    
}

