import BaseApi from "../../BaseApi";
import { ErrorCallback, onfinally, SuccessCallback } from "../../TypeScript/ApiTypescripts";



const FetchVideosAction = ({onSuccess,onFailed,onFinally}:{onSuccess?:SuccessCallback,onFailed?:ErrorCallback,onFinally?:onfinally})=>{
    BaseApi.get(`v2/campaign-list`).then((res)=>{
        onSuccess?.(res.data);
    }).catch((err)=>{
        onFailed?.(err);
        console.log('FetchVideosAction Failed',err.response.data.message)
    }).finally(()=>{
        onFinally?.();
    })
}

export {FetchVideosAction}