import axios from "axios";

const axiosURL = axios.create({
     baseURL: "http://localhost:5000"
   // baseURL:"https://technic-soft-management-system.netlify.app/"
});

export default axiosURL