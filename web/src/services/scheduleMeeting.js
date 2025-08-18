import axios from "./axios";

export default class MeetingService {
    static save(data) {
        return axios.post(`/meeting/save`, data);
    }
}

