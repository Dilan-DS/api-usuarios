import { Router } from "express";
import * as userService from "../services/userService.js";


const router = Router()

router.get('/', async (req, res, _next) =>{
    // quiery hace lo mismo q get lanzar parametros 

    try{
        const users = await userService.getAll();
        res.status(200).json({ data: users })
    } catch(error){
        _next(error)
    }

})
// no funcionaria xq no va saber a cua ejecutar xq los dos son get no tiene un params 


router.get('/:id', async (req, res, _next) =>{
    try{
        const user = await userService.getById(req.params.id)
        res.status(200).json({data: user})
    } catch (error){
        _next(error)

    }
})
router.put("/:id", async (req, res, _next) => {
    try {
        const user = await userService.update(req.params.id, req.body);
        res.status(200).json({data: user});
    } catch (error) {
        _next(error);
    }
});

router.delete("/:id", async (req, res, _next) => {
    try {
        const result = await userService.remove(req.params.id);
        res.status(200).json(result);
    } catch (error) {
        _next(error);
    }
});



// post para el se acede ala infodel usuario con el req.body
// get mediante el params 


export default router;