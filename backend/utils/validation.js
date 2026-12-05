const validator = require('validator');

const validate = (data)=>{
    const mandatoryFields = ['name', 'email', 'role', 'password'];

    const IsAllowed = mandatoryFields.every((k)=> Object.keys(data).includes(k));

    if(!IsAllowed){
        throw new Error("Missing mandatory feilds")
    }

    if(!validator.isEmail(data.email)){
        throw new Error("Try a correct email Id")
    }

    if(!validator.isStrongPassword(data.password)){
        throw new Error("Password is too weak")
    }
}

module.exports = validate;