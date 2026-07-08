class AuthService{
    static validatePassword(inputPassword:any){
        return inputPassword === process.env.API_Key;
    }
}
module.exports = AuthService;