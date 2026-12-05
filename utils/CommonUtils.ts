import cryptojs from 'crypto-js';


export default class CommonUtils{

    private secretkey:string;
    constructor(){
        //is.secretkey=process.env.SECRET_KEY?process.env.SECRET_KEY:""; 
         if(process.env.SECRET_KEY){
            this.secretkey=process.env.SECRET_KEY;
         }else{
            throw new Error("Secret key is not defined in environment variables");
         }
  
    }
    public encryptData(data:string):string{
            const encryptedData=cryptojs.AES.encrypt(data,this.secretkey).toString();
            console.log(encryptedData);
            return encryptedData;
         }
    public decryptData(encryptedData:string):string{
        const bytes=cryptojs.AES.decrypt(encryptedData,this.secretkey);
        const decryptedData=bytes.toString(cryptojs.enc.Utf8);
        console.log(decryptedData);
        return decryptedData;
    }
}