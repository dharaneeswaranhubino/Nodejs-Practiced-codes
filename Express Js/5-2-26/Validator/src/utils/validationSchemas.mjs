export const createValidationSchema = {
    user_name:{
        notEmpty:{
            errorMessage:"User Name must not be empty"
        },
        isLength:{
            options:{min:3, max:12},
            errorMessage:"User Name length must be 3 to 12 charecters"
        },
        isString:{
            errorMessage:"UserName must be a String"
        }
    },

    age:{
        notEmpty:{
            errorMessage:"User Age must not be empty"
        }
    }

}