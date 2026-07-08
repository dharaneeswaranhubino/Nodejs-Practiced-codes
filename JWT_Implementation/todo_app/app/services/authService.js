class AuthService{
    static validatePassword(inputPassword){
        return inputPassword === process.env.API_Key;
    }
}
module.exports = AuthService;