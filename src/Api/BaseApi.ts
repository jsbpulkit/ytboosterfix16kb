import Axios from "axios";

const BaseApi = Axios.create({
    baseURL: "https://apis.youtubeboosters.com/public/api/",
    timeout:5000
});

const BaseToken = (token:string)=>{
    BaseApi.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

export default BaseApi
export {BaseToken}