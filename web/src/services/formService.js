import axios from "./axios";

export default class FormService{
    static async partner(formData){
        return await axios.post("/subscription/save",formData);
    }

    static async course(formData){
        return await axios.post("/query/save",formData);
    }
}