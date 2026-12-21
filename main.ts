import*as f from'fs'
process.umask(18)
let e=process.env,i=e.MAKEFUN_INPUT_DIR||'/input',o=e.MAKEFUN_OUTPUT_DIR||'/output',n=f.readdirSync(i)[0],r=(''+f.readFileSync(i+'/'+n)).split('\n')
r.pop()
let k=s=>s.split('\t')[1].replace(/\d+/g,m=>m.padStart(99,0))
r.sort((a,b)=>(k(a)>k(b))-(k(a)<k(b)))
f.writeFileSync(o+'/'+n.slice(0,-2)+'out',r.join('\n')+'\n')
