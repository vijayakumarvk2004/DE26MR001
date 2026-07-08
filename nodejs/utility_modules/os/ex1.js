var os = require('os');

console.log("OS: " + os.type());
console.log("Platform: " + os.platform());
console.log("Architecture: " + os.arch());
console.log("Hostname: " + os.hostname());
console.log("Release: " + os.release());
console.log("Totalmem : " + os.totalmem());
console.log("Totalmem in KB: " + os.totalmem()/1024);
console.log("Totalmem in MB: " + os.totalmem()/(1024*1024));
console.log("Totalmem in GB: " + os.totalmem()/(1024*1024*1024));

console.log("UserInfo: " + os.userInfo().username);
console.log("Homedir: " + os.userInfo().homedir);
console.log("UserInfo: " + os.userInfo().shell);
console.log("UserInfo: " + os.userInfo().gid);

console.log("Homedir: " + os.homedir());
console.log("NetworkInterfaces: " + os.networkInterfaces());


// hostname()WINCTRL-TGD9CAU