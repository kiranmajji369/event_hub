const {StandardCheckoutClient,StandardCheckoutPayRequest,Env}=require('@phonepe-pg/pg-sdk-node');

let client;
const configured=()=>Boolean(process.env.PHONEPE_CLIENT_ID&&process.env.PHONEPE_CLIENT_SECRET&&process.env.PHONEPE_CLIENT_VERSION);
const getClient=()=>{if(!configured())throw new Error('PhonePe requires PHONEPE_CLIENT_ID, PHONEPE_CLIENT_SECRET and PHONEPE_CLIENT_VERSION');if(!client){client=StandardCheckoutClient.getInstance(process.env.PHONEPE_CLIENT_ID,process.env.PHONEPE_CLIENT_SECRET,Number(process.env.PHONEPE_CLIENT_VERSION),String(process.env.PHONEPE_ENV||process.env.PHONEPE_ENVIRONMENT||'SANDBOX').toUpperCase()==='PRODUCTION'?Env.PRODUCTION:Env.SANDBOX,false)}return client};
const createOrder=({merchantOrderId,amount,redirectUrl})=>getClient().pay(StandardCheckoutPayRequest.builder().merchantOrderId(merchantOrderId).amount(Math.round(Number(amount)*100)).redirectUrl(redirectUrl).expireAfter(600).build());
const orderStatus=merchantOrderId=>getClient().getOrderStatus(merchantOrderId,true);
const validateCallback=(username,password,authorization,body)=>getClient().validateCallback(username,password,authorization,body);
module.exports={configured,getClient,createOrder,orderStatus,validateCallback};
