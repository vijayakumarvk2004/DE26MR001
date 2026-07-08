const express=require('express')
const router=express.Router()
const leaveRouter=require('../controller/leaveController')

router.get("/",leaveRouter.getAllLeaves)

router.get("/:id",leaveRouter.getLeaveById)

router.post("/",leaveRouter.createLeave)

router.put("/:id",leaveRouter.updateLeave)

router.patch("/:id",leaveRouter.patchUpdateLeave)

router.delete("/:id",leaveRouter.deleteLeave)

module.exports=router