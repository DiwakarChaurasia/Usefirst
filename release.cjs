const fs=require('node:fs')
require('./checks.cjs')
fs.mkdirSync('dist',{recursive:true})
fs.copyFileSync('UseFirst.html','dist/UseFirst.html')
