import BaseApi from "../../BaseApi";
import { ErrorCallback, onfinally, SuccessCallback } from "../../TypeScript/ApiTypescripts";



const ExtensionAction = ({onSuccess,onFailed,onFinally}:{onSuccess?:SuccessCallback,onFailed?:ErrorCallback,onFinally?:onfinally})=>{
    BaseApi.get(`v2/dashboard`).then((res)=>{
        onSuccess?.(res.data);
    }).catch((err)=>{
        onFailed?.(err);
        console.log('ExtensionAction Failed',err.response.data.message)
    }).finally(()=>{
        onFinally?.();
    })
}

const ExtensionFinishAction = ({campaign_id,onSuccess,onFailed,onFinally}:{campaign_id:string,onSuccess?:SuccessCallback,onFailed?:ErrorCallback,onFinally?:onfinally})=>{
    BaseApi.post(`v2/camaign-done`,{campaign_id:campaign_id}).then((res)=>{
        onSuccess?.(res.data);
    }).catch((err)=>{
        onFailed?.(err);
        console.log('ExtensionFinishAction Failed',err.response.data.message)
    }).finally(()=>{
        onFinally?.();
    })
}

export {ExtensionAction,ExtensionFinishAction}