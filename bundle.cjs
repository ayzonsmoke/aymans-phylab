const fs=require('fs'),read=n=>fs.readFileSync(n,'utf8')
const spring=fs.readFileSync('spring.html').toString('base64')
const js='const springURL=URL.createObjectURL(new Blob([Uint8Array.from(atob("'+spring+'"),c=>c.charCodeAt(0))],{type:"text/html;charset=utf-8"}));document.querySelector("a[href=spring]").href=springURL;\n'+read('models.js')+'\n'+read('app.js').replaceAll('spring.html',"'+springURL+'")
new Function(js)
const html=read('index.html').replace('spring.html','spring').replace('<script src=models.js></script><script src=app.js></script>',()=>'<script>'+js+'</script>')
fs.writeFileSync('../AymansPhyLab.html',html)

