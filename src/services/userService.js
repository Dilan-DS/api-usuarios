// import {
//   removeUser,
//   createUser,
//   updateUser,
//   finAll,
//   finById,
// } from "../models/userModel";

import * as UserModel from "../models/userModel.js";

export const getAll = async ()=>{
    return await UserModel.finAll()
}

export const getById= async(id)=>{
    const user = await UserModel.finById(id);
    if(!user){
        const error = new Error(`Usuario con id ${id} no encontrado`)
        error.status = 404
        throw error
    }
    return user
}

export const create = async ({name, email})=>{
    if(!name) throw new Error("El campo name el requerido")
    if(!email) throw new Error("El campo email es requerido")
    
    return await UserModel.createUser({name, email})

}

export const update = async (id, data) =>{
    await UserModel.finById(id);
    return UserModel.updateUser(id, data);

}

export const remove = async (id) =>{
    const deleted = await UserModel.removeUser(id);
    if(!deleted) throw new Error( ` ID: ${id} usuarios no encontrado `)
    return{
        message :` ID: ${id} Usuario eliminado `
    }
}