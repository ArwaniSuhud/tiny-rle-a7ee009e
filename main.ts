F=require("fs");process.umask(0);i=process.env.MAKEFUN_INPUT_DIR||"/input";o=process.env.MAKEFUN_OUTPUT_DIR||"/output";[f]=F.readdirSync(i);
F.writeFileSync(o+"/"+f.slice(0,-2)+"out",F.readFileSync(i+"/"+f,"utf8").replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:""))
