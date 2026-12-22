export const INR_TO_USD_RATE=Number(import.meta.env.VITE_INR_TO_USD_RATE||0.012);
export const usd=value=>Number(value||0)*INR_TO_USD_RATE;
export const formatUsd=value=>'$'+usd(value).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
