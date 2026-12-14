s=require('fs'),e=process.env,a=e.MAKEFUN_INPUT_DIR||'/input',b=e.MAKEFUN_OUTPUT_DIR||'/output',[c]=s.readdirSync(a)
s.writeFileSync(b+'/'+c.slice(0,-2)+'out',(''+s.readFileSync(a+'/'+c)).replace(/[A-Z]+/g,x=>x.replace(/(.)\1*/g,m=>m.length+m[0])).replace(/.*\n/,''))
