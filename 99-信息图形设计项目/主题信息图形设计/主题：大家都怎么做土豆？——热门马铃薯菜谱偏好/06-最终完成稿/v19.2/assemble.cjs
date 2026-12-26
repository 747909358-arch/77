// Node.js 18+。与链接版 SVG 及八张 PNG 放在同一目录。
const fs = require("node:fs"), path = require("node:path"), crypto = require("node:crypto");
const local = name => path.join(__dirname,name);
let count = 0;
const svg = fs.readFileSync(local("v192-linked.svg"),"utf8").replace(/v192(-art[2-8])?\.png/g,name=>{
  ++count;
  return "data:image/png;base64," + fs.readFileSync(local(name)).toString("base64");
});
if(count!==8 || crypto.createHash("sha256").update(svg).digest("hex")!=="876793bceb90b1f4d5f7569f77084ee22ac2b0a820a24d2bfeaf6631bf02df81") throw Error("素材或源稿不匹配");
fs.writeFileSync(local("v192-embedded.svg"),svg,{flag:"wx"});
