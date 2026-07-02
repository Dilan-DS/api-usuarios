import { pool } from "../db/pool.js";

// CRUD de usuarios 

// Obtener todos los usuarios 

export const finAll = async () =>{
    // conectarse a mysql y esperar una respuesra await y async ese metodo simpre va a espera el resultado de esa ejecucion en donde tiene q esperar con await 
    const [rows] = await pool.execute('SELECT * FROM users ORDER BY name');
    return rows;
}

// obtener un usuario po su id 
export const finById = async (id) =>{
    // conectarse a mysql y esperar una respuesra await y async ese metodo simpre va a espera el resultado de esa ejecucion en donde tiene q esperar con await 
    const [rows] = await pool.execute('SELECT * FROM users WHERE id = ? ', [id]);
    return rows[0];
}

// crear un uusario


export const createUser = async({name, email})=>{
    const [result] = await pool.execute('INSERT INTO users (name, email) VALUES (?, ?)',[name, email]);
    return finById(result.insertId);
}

// update 

export const updateUser = async(id, {name, email}) =>{
    const fields = [];
    const values = [];

    if(name !== undefined) {fields.push('name = ?'); values.push(name)}
    // fields =['name = ?']
    // values =['dilan']
    if(email !== undefined) {fields.push('email = ?'); values.push(email)}
    // fields =['email = ?']
    // values =['stephanogalvez100@gamal.com']
    // compara si los calores son iguales independientes del tipo de dato, comparacion exacta valida el tipo de datos 
    if (fields.length === 0) return finById(id);
    values.push(id);

    //solo caunado devuelve o espera q se esj¿cute una accion si o si va a ir el async y el await
    // forma de interpolar

    // values =['stephanogalvez100@gamal.com']
    await pool.execute(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`,values);// join permite converti el arreglo en cadena
    return finById(id)
}

// metodo pra DELETE USER
export const removeUser = async (id)=>{
    const [result] = await  pool.execute('DELETE FROM users WHERE id = ?', [id])
    return result.affectedRows > 0
}

