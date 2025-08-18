import axios from "./axios";

export default class TestimonialService{
    static async video(){
        return await axios.get("/testimonials-video/list");
    }

    static async list(){
        return await axios.get("/testimonials/list");
    }
}