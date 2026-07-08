export const userValidationSchema = {
    user_name:{
        notEmpty:{
            errorMessage:"User Name must not be empty"
        },
        isLength:{
            options:{min:3, max:12},
            errorMessage:"User_name must have values between 3 to 12"
        },
        isString:{
            errorMessage:"user_name must be string values"
        }
    },

    age:{
        notEmpty:{
            errorMessage:"Age must not be empty"
        }
    }
}