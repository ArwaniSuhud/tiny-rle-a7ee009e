F=require("fs");process.umask(0);f=F.readdirSync("/input")[0];F.writeFileSync("/output/"+f.slice(0,-2)+"out",F.readFileSync("/input/"+f,"utf8").replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:""))
