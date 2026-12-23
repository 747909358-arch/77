# 菜谱类别编码记录｜版本0.3（模型辅助初编码，待人工复核）

## 编码对象与规则
对象为 BBC Good Food Potato recipe ideas 合集当前已采集的122条可评分菜谱。采用七类单标签工作分类，按菜名主体和主要成品形态判定。先看最终成品（pie/tart/gratin、soup、mash等），再看主要烹饪方式；不按配料或饮食标签分类。

## 编码状态
- R001–R047：沿用既有编码，待抽样复核。
- R048–R122：59条模型辅助初编码、待人工复核；另有5条通过BBC原菜谱步骤核验后完成初编码，仍待人工复核。
- 11条暂列“待复核”，不进入七类L2。
- 本轮初编码不是人工终审结论，不能写成“已完成人工编码”。

## 待复核记录
| ID | 菜谱 | 原因 |
|---|---|---|
| R054 | Smashed potato, dill, feta & pickled red onion salad | 沙拉形态未被现有七类覆盖 |
| R061 | Roasted asparagus & smashed new potato salad | 沙拉形态未被现有七类覆盖 |
| R068 | Pierogi | 饺类/面食形态未被现有七类覆盖 |
| R073 | Cepelinai (meat & potato dumplings) | 饺类形态未被现有七类覆盖 |
| R074 | Baby potatoes in sea salt with herb salsa | 盐煮整颗土豆的主形态未被现有七类明确覆盖 |
| R092 | One-pot green bean, potato & pesto pasta | 面食形态未被现有七类覆盖 |
| R095 | Red & white potato salad with pickled onions | 沙拉形态未被现有七类覆盖 |
| R096 | New potato & rosemary focaccia | 面包形态未被现有七类覆盖 |
| R097 | Asparagus with peas, mint & Jersey Royals in wild garlic butter | 水煮土豆与黄油蔬菜配菜，现有七类未覆盖 |
| R101 | Gnocchi with parsley, butter & samphire | 意式面食形态未被现有七类覆盖 |
| R122 | Black bean potato nachos | 零食拼盘形态未被现有七类覆盖 |

## 本轮已查原菜谱步骤的五条
1. R064 Potato scones with smoked salmon & soured cream → C06；页面步骤写明平底锅每面煎3–4分钟。
2. R082 Hot paprika potatoes with garlic mayo → C04；页面步骤写明先煮后烤箱烘烤25–30分钟。
3. R093 Easy potato scones → C06；页面步骤写明煎锅每面煎约3分钟。
4. R094 Potato skin tacos → C04；页面步骤为微波软化烤土豆、烤架烤脆外皮后填入馅料，暂按烤土豆皮主体归类。
5. R098 Cheese, leek & potato pide → C03；页面将pide描述为船形tart，按最终馅饼形态归类。

## 仍需人工复核的边界
- 薯条/ chips：R056、R104、R112暂归C06；须核实具体制法及是否需扩展“炸制/薯条”类别。R100 oven chips暂归C04。
- 泥状蘸酱：R059 Tapenade skordalia暂归C07，须核对主体是否确为土豆泥。
- 混合焗烤：R071 Boulanger potatoes、R102 Rumbledethumps暂归C03，须核对成品形态。
- 鱼肉搭配菜：R055暂归C04（烤土豆主体、鱼酱搭配）；肉/鱼与土豆共同构成主菜者暂归C02。

## 人工复核要求
- 对11条待复核记录逐条查看原始菜谱页，决定是否扩展类别或保持未分类。
- 对59条模型辅助初编码逐条核对，并记录改码理由；对5条页面步骤核验编码也需人工确认。
- 对R001–R047既有编码进行分层抽样复核，重点检查C02/C03/C04/C06边界。
- 若七类不足，先由人工确认分类体系修订稿，再统一重编码全样本；不可只为少数记录临时增类。
- 完成复核后更新L1的category_coding_status，再重算L2。
