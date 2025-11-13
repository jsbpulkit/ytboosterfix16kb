import Axios from "axios";
import BaseApi from "../../BaseApi"
import { ErrorCallback, onfinally, SuccessCallback } from "../../TypeScript/ApiTypescripts";



const AuthLoginAction = ({email,onSuccess,onFailed,onFinally}:{email:string,onSuccess?:SuccessCallback,onFailed?:ErrorCallback,onFinally?:onfinally})=>{
    BaseApi.post(`v1/login`,{email}).then((res)=>{
        onSuccess?.(res.data.data);
    }).catch((err)=>{
        onFailed?.(err);
        console.log('LoggedIn Failed',err.data)
    }).finally(()=>{
        onFinally?.();
    })
}


// Update
const AuthUpdateAction = ({onSuccess,onFailed,onFinally}:{onSuccess?:SuccessCallback,onFailed?:ErrorCallback,onFinally?:onfinally})=>{
    Axios.get(`https://extension.youtubeboosters.com/update.php`).then((res)=>{
        onSuccess?.(res.data);
    }).catch((err)=>{
        onFailed?.(err);
        console.log('AuthUpdateAction Failed',err.data)
    }).finally(()=>{
        onFinally?.();
    })
}

export {AuthLoginAction, AuthUpdateAction}