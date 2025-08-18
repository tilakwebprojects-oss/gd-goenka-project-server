import axios from "./axios";

export default class Service {

    static list(data) {
        return axios.get('property/list', { params: data });
    }

    static Detail(slug) {
        return axios.get(`property/details/${slug}`);
    }

    

    static Featurelist(data) {
        return axios.get('feature/list', { params: data });
    }


    // Type API:
    static propertyTypeList(data) {
        return axios.get('type/list-parents', { params: data });
    }
}

