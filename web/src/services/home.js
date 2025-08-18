import axios from "./axios";

export default class HomeServices {
  static geBanner(data) {
    return axios.get("home-banner/list");
  }

  static getCounterList(data) {
    return axios.get("gold-strip/list");
  }

  static getWhyChooseUs(data) {
    return axios.get("choose-us/list");
  }

  static  getCategoryData(data) {
    return axios.get("type/list-parents?isAll=1");
  }

}
