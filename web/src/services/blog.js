import axios from "./axios";

export default class BlogService {

    static list(query) {
        return axios.get('blog/list', { params: query });
    }
    
    static detail(slug) {
        return axios.get(`blog/details/${slug}`);
    }

   
}