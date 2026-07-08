const express=require('express')
const router=express.Router()
const loanRouter=require('../controller/loanController')

router.get("/loans",loanRouter.getAllloans)

router.get("/loans/:id",loanRouter.getloanById)

router.post("/loans",loanRouter.createloan)

router.put("/loans/:id",loanRouter.updateloan)

router.patch("/loans/:id",loanRouter.patchUpdateloan)

router.delete("/loans/:id",loanRouter.deleteloan)

module.exports=router