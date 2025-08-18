import axios from "axios";
// import { getToken } from '../utils/get-token';
const axiosInstance = axios.create({
  // baseURL: "http://localhost:5589/user/",
  baseURL:"https://api.gdgoenkahealthcare.com/user/"
  // baseURL: "http://65.1.134.152:8515/user/",
  // baseURL: "https://5s3wsb95-5589.inc1.devtunnels.ms/user/",
});

axiosInstance.interceptors.request.use(
  (config) => {
    // console.log(getToken(),"MY TOEKKN")
    // if (getToken()) {
    //     config.headers.authorization = 'Bearer ' + getToken()
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    if (typeof response.data == typeof String()) {
      return { data: response.data, headers: response.headers };
    }
    return { ...response.data, headers: response.headers };
  },
  (error) => {
    let response = {};
    if (typeof error.response?.data !== "undefined") {
      response = error.response?.data;
      if (!response?.message) {
        response.message = error.message;
      }
      if (response.errors && Array.isArray(response.errors)) {
        response.message = response.errors[0].msg;
      }
    } else {
      response.message = error.message;
    }
    return Promise.reject(response);
  }
);
export default axiosInstance;
