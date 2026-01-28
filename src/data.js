export const API_KEY ='AIzaSyDZDjSNEq2ueKGR7UAxTxfhUuPAUGB7QTQ';

export const value_converter = (value) => {
    if(value>=1000000){
        return Math.floor(value/1000000) + "M";
    }
    else if(value>=1000){
        return Math.floor(value/1000) + "K";
    }
    else{
        return value;
    }
}