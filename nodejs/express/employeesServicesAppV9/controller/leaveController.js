exports.getAllLeaves=(req,res)=>{
    res.send("Hi, I am from get-all-leaves service")
}

exports.getLeaveById=(req,res)=>{
    res.send("Hi, I am from get-leave-by-id service")
}

exports.createLeave=(req,res)=>{
    res.send("Hi, I am from create-leave service")
}

exports.updateLeave=(req,res)=>{
    res.send("Hi, I am from update-leave service")
}

exports.patchUpdateLeave=(req,res)=>{
    res.send("Hi, I am from patch-update-leave service")
}

exports.deleteLeave=(req,res)=>{
    res.send("Hi, I am from delete-leave service")
}