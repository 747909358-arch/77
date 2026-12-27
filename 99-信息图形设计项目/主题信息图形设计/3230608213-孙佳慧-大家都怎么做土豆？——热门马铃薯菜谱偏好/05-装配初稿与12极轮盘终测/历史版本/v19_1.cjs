// Node.js 18+。在本文件所在目录运行 node v19_1.cjs，或传入原稿绝对路径及输出目录。
const fs = require("node:fs"), path = require("node:path"), crypto = require("node:crypto");
const src = process.argv[2] || path.join(__dirname, "大家都怎么做土豆_v19_可编辑.svg");
const out = path.join(process.argv[3] || __dirname, "大家都怎么做土豆_v19.1_校样.svg");
const hash = s => crypto.createHash("sha256").update(s).digest("hex");
let svg = fs.readFileSync(src, "utf8");
if (hash(svg) !== "0db556ad59160d26b906f82d60c3369414289aacf00f9c461a54122cafcbb08d") throw Error("原稿版本不匹配");
for (const [old, value, n] of [
  ["评分数量对比","加权评分对比",2],
  ['r="9.4" fill="#b18a48"', 'r="9.4" fill="#955308"',7],
  ['font-family="Noto Serif CJK SC"', 'font-family="Noto Serif CJK SC, Noto Serif SC, SimSun, serif"',1]
]) {
  if (svg.split(old).length !== n+1) throw Error("匹配数异常 "+old);
  svg=svg.replaceAll(old,value);
}
fs.writeFileSync(out,svg,{flag:"wx"});
console.log(hash(svg));
