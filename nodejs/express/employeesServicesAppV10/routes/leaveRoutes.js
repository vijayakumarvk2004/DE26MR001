const express=require('express')
const router=express.Router()
const leaveRouter=require('../controller/leaveController')

router.get("/leaves",leaveRouter.getAllLeaves)

router.get("/leaves/:id",leaveRouter.getLeaveById)

router.post("/leaves",leaveRouter.createLeave)

router.put("/leaves/:id",leaveRouter.updateLeave)

router.patch("/leaves/:id",leaveRouter.patchUpdateLeave)

router.delete("/leaves/:id",leaveRouter.deleteLeave)

module.exports=router