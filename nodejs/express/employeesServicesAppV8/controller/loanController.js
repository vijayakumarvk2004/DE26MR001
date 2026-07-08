exports.getAllloans=(req,res)=>{
    res.send("Hi, I am from get-all-loans service")
}

exports.getloanById=(req,res)=>{
    res.send("Hi, I am from get-loan-by-id service")
}

exports.createloan=(req,res)=>{
    res.send("Hi, I am from create-loan service")
}

exports.updateloan=(req,res)=>{
    res.send("Hi, I am from update-loan service")
}

exports.patchUpdateloan=(req,res)=>{
    res.send("Hi, I am from patch-update-loan service")
}

exports.deleteloan=(req,res)=>{
    res.send("Hi, I am from delete-loan service")
}