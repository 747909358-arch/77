> **历史文件说明（2026-12-23）：** 本文是F01–F12旧候选体系的覆盖审计，不是当前D01–D13编码依据。现行工作规则见 `potato_dish_form_taxonomy_v1.md`，边界澄清见 `potato_dish_form_taxonomy_v1.1_review.md`。本文保留用于追溯旧体系的遗漏与重复映射。\n\n# F01–F12候选分类覆盖审计｜2026-12-23

> 审计对象：讨论稿《菜谱类别体系修订提案 0.1》中的F01–F12样本映射，与当前122条L1基础表逐条对照。此文件是候选映射完整性检查，不是正式重编码，也不构成类别体系批准。

## 审计结果

- L1样本：122条。
- 提案表格中可解析到的候选映射：105个recipe_id键；其中R112被映射到两个候选类，故唯一覆盖记录为105条。
- 未出现在F01–F12表格映射中的记录：17条。
- 重复映射：1条（R112同时落入F01范围R108–R114与F08）。
- 当前提案表格不能作为122条全量重编码依据。

## 一、17条未被表格映射覆盖的记录

| recipe_id | 菜谱 | 当前L1类别 | 候选方向 | 审计意见 |
|---|---|---|---|---|
| R003 | Leek, bacon & potato soup | 汤羹 | F01 | 补入候选映射 |
| R005 | Mushroom & potato soup | 汤羹 | F01 | 补入候选映射 |
| R008 | Potato & Savoy cabbage soup with bacon | 汤羹 | F01 | 补入候选映射 |
| R013 | Minty pea & potato soup | 汤羹 | F01 | 补入候选映射 |
| R019 | Creamy smoked salmon, leek & potato soup | 汤羹 | F01 | 补入候选映射 |
| R026 | Mom's leek & potato soup with mustard toasts | 汤羹 | F01 | 补入候选映射 |
| R014 | Chicken piccata with garlicky greens & new potatoes | 烤盘/肉鱼搭配主菜 | F02 | 补入候选映射；仍按“共同构成完整主菜”判定 |
| R015 | Salmon pesto sheet-pan dinner with baby roasted potatoes | 烤盘/肉鱼搭配主菜 | F02 | 补入候选映射 |
| R020 | Chicken & new potato sheet-pan bake | 烤盘/肉鱼搭配主菜 | F02 | 补入候选映射 |
| R040 | Cod with an orange & dill crumb and hasselback potato | 烤盘/肉鱼搭配主菜 | F02 | 补入候选映射；鱼与土豆共同构成主菜 |
| R025 | Cheese, onion & potato pie | 焗烤/派 | F03 | 补入候选映射 |
| R028 | Apple, cheese & potato pie | 焗烤/派 | F03 | 补入候选映射 |
| R036 | Triple cheese & bacon dauphinoise | 焗烤/派 | F03 | 补入候选映射 |
| R038 | Domino dauphinoise | 焗烤/派 | F03 | 补入候选映射 |
| R042 | Lighter fennel & potato gratin | 焗烤/派 | F03 | 补入候选映射 |
| R046 | Cheese and potato pie | 焗烤/派 | F03 | 补入候选映射 |
| R122 | Black bean potato nachos | 待复核 | F04/F08待裁决 | 不能仅凭当前表格强行归类；按最终成品形态人工裁决 |

## 二、1条重复映射

**R112 French fries** 同时被F01的范围表达“R108–R114”和F08的明确清单收录。该冲突来自范围写法，不是菜谱本身有双重主类别。建议将F01范围拆写为“R108–R111、R113–R114”，并将R112仅保留在F08候选中。

## 三、需保留的分类边界

- R122 nachos：页面证据显示土豆薄片烤脆后叠加黑豆和芝士。若F08“脆薯制品”包括薄片脆薯底，可能归F08；若F04涵盖非条状/楔形的烤制土豆形态，也可能归F04。应在定义中明确“脆薯制品”的边界后再单选。
- F10：R073 cepelinai、R092 pasta、R101 gnocchi、R068 pierogi在成品形态上并不完全同质；R068还缺少与L1评分信息匹配的原始页面证据。不得因类别表将其列入候选，就视为证据已核验。
- F11与F12分别只有1条和2条候选记录。可保留形态编码，但是否作为主统计类别，应结合研究目的与小样本披露决定，不应为了均衡类别数量而合并异质对象。

## 四、执行结论

1. 本轮只建立覆盖审计，不修改L1现有类别字段，不重算L2。
2. 将遗漏记录补入讨论稿候选映射，并修正R112范围冲突后，再进行全量122条逐条复核。
3. 对每条正式编码记录保留旧值、新值、理由、证据、复核者、日期与规则版本。
4. 只有人工确认分类定义与逐条映射后，才能冻结新分类体系并生成正式L2派生表。
