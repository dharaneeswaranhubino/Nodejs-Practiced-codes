import {users} from "../ConstantDatas/userData.mjs"
import {products} from "../ConstantDatas/productDatas.mjs"

export const getUserIndexById = (req,res, next)=>{
    const id=parseInt(req.params.id);
    if(isNaN(id)){
        res.status(400).send({msg:"Bad request, Invalid ID"})
    }
    const userIndex = users.findIndex((user)=>user.id === id);
    if(userIndex === -1){
        res.status(404).send({msg:"User Details Not found"})
    }
    req.userIndex = userIndex;
    next();

}
export const getProductIndexById = (req,res,next)=>{
    const id=parseInt(req.params.id);
    if(isNaN(id)){
        res.status(400).send({msg:"Bad request, Invalid ID"})
    }
    const userIndex = products.findIndex((user)=>user.id === id);
    if(userIndex === -1){
        res.status(404).send({msg:"Product Details Not found"})
    }
    req.userIndex = userIndex;
    next();

}