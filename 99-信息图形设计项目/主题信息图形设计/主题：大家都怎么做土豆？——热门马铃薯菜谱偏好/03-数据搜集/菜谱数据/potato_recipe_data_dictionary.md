# 菜谱数据字典与血缘｜BBC Good Food 试采样

## 数据范围与状态
- 来源：BBC Good Food「Potato recipe ideas」合集第1、2、3、4、5、6页。
- 页面显示合集总量125条；当前已录入第1、2、3、4、5、6页共122条有可评分字段的菜谱；第3页页面标示第49–71条，共23条；第72条未出现在该页结果中，未补造。新增75条中，59条为模型辅助初编码、待人工复核；16条标为“待复核”，不纳入七类L2。
- 另有1条“How to roast potatoes”教学内容未作为菜谱记录，因为列表未显示可用评分字段。
- 当前表是网页列表的人工转录与结构化整理，属于L1，不是网站后台L0数据。
- 采集日期需在正式提交前由执行者记录；不可用仓库修改日期替代网页采集日期。

## 文件与记录粒度
| 文件 | 层级 | 一行代表什么 | 说明 |
|---|---|---|---|
| potato_recipes_L1_base.csv | L1 | 一条菜谱 | 13个原子字段（含类别编码状态与备注） |
| potato_recipe_tags_L1.csv | L1 | 一条菜谱与一个饮食标签的关系 | 一菜谱可对应多行 |
| potato_preference_L2_derived.csv | L2 | 一个菜式类别 | 暂基于106条已赋七类标签的L1记录计算，仍待人工复核 |
| potato_recipe_coding_review.csv | L1复核清单 | 一条待复核菜谱 | 记录现有七类未覆盖或标题信息不足的条目 |

## L0–L3 数据血缘
| dataset_id | data_level | source_dataset_id | record_grain | transformation | evidence_status | source_reference |
|---|---|---|---|---|---|---|
| POTATO-BBC-L1-001 | L1 | BBC Good Food 合集第1页 | 一行一条可评分菜谱 | 转录名称、评分、评分数、总用时、难度；类别人工编码 | 页面字段直接转录+人工编码 | https://www.bbcgoodfood.com/recipes/collection/potato-recipes |
| POTATO-BBC-L1-002 | L1 | BBC Good Food 合集第2页 | 一行一条可评分菜谱 | 同上 | 页面字段直接转录+人工编码 | https://www.bbcgoodfood.com/recipes/collection/potato-recipes?page=2 |
| POTATO-BBC-L1-003 | L1 | BBC Good Food 合集第3页 | 一行一条有评分菜谱（23条） | 转录名称、评分、评分数、总用时、难度和饮食标签；类别暂待人工编码 | 用户保存HTML页面字段直接转录 | https://www.bbcgoodfood.com/recipes/collection/potato-recipes?page=3 |
| POTATO-BBC-L1-004 | L1 | BBC Good Food 合集第4页 | 一行一条有评分菜谱（23条） | 转录名称、评分、评分数、总用时、难度；类别暂待人工编码 | 用户保存HTML页面字段直接转录 | https://www.bbcgoodfood.com/recipes/collection/potato-recipes?page=4 |
| POTATO-BBC-L1-005 | L1 | BBC Good Food 合集第5页 | 一行一条有评分菜谱（24条） | 同上 | 用户保存HTML页面字段直接转录 | https://www.bbcgoodfood.com/recipes/collection/potato-recipes?page=5 |
| POTATO-BBC-L1-006 | L1 | BBC Good Food 合集第6页 | 一行一条有评分菜谱（5条） | 同上 | 用户保存HTML页面字段直接转录 | https://www.bbcgoodfood.com/recipes/collection/potato-recipes?page=6 |
| POTATO-BBC-TAGS-001 | L1 | POTATO-BBC-L1-001/002/003/004/005/006 | 一行一条菜谱-标签关系 | 将多个饮食标签拆为多行 | 页面字段直接转录+关系拆分 | 上述已采集合集分页页面 |
| POTATO-BBC-L2-001 | L2 | POTATO-BBC-L1-001/002（仅47条已编码记录） | 一行一个人工类别 | 按类别计算数量、评分数合计、均值、加权均值和份额 | 公式派生 | 本项目L1基础表 |

## 字段字典
| 字段 | 类型 | 含义 | 单位/口径 | 来源 |
|---|---|---|---|---|
| recipe_id | 字符串 | 项目内部主键 | R001–R122 | 项目生成 |
| recipe_name_original | 字符串 | 页面菜谱原名 | 保留英文原文 | 页面转录 |
| dish_category_manual | 名义型 | 菜式主类别 | 单标签工作编码；编码状态与备注字段区分既有编码、模型辅助初编码和待人工判断 | 项目编码 |
| rating_out_of_5 | 数值 | 页面平均星级 | 0–5分 | 页面转录 |
| rating_count | 整数 | 页面累计评分条数 | 条；不是浏览量/销量/独立人数 | 页面转录 |
| total_time_minutes | 整数 | 页面总用时 | 分钟；小时换算为分钟 | 页面转录与单位转换 |
| difficulty_original | 名义型 | 页面难度标签 | 保留原始英文 | 页面转录 |
| source_page | 整数 | 合集页码 | 1、2、3、4、5或6 | 采集记录 |
| source_site | 字符串 | 来源平台 | BBC Good Food | 来源元数据 |
| collection_name | 字符串 | 合集名称 | Potato recipe ideas | 来源元数据 |
| collection_total_listed | 整数 | 页面显示合集总数 | 条；当前页面显示125 | 页面转录 |
| dietary_tag | 字符串 | 饮食标签 | 每行一个标签 | 标签关系表，页面转录 |

## L2计算口径
- 菜谱数：类别内recipe_id去重计数。
- 评分数合计：类别内rating_count求和。
- 平均评分：类别内rating_out_of_5算术平均。
- 评分数加权平均评分：Σ(rating_out_of_5 × rating_count) ÷ Σ(rating_count)。
- 平均用时：类别内total_time_minutes算术平均。
- 评分数占样本评分数比例：类别评分数合计 ÷ 全样本评分数合计 × 100%。
- 不对页面评分数去重；跨菜谱评分数不能推断为不同的人数。

## 当前样本统计核对
- 当前122条L1记录中，页面评分数量合计5,200；按评分数量加权的总体平均评分约4.53/5（仅描述已采集122条，不代表完整125条合集）。
- 当前106条记录已有七类初始编码（47条既有编码+59条模型辅助初编码），评分数量合计5,107；16条待复核记录评分数量合计93。
- L2暂定表仅以106条已赋类记录为范围，类别占比分母为5,107；59条新编码和47条既有编码均待人工复核，不得写成最终人工编码结果。
- 类别评分数合计及份额：汤羹1296（31.75%）；烤盘/肉鱼搭配主菜889（21.78%）；焗烤/派884（21.66%）；烘烤/整颗/切花416（10.19%）；咖喱/炖煮257（6.30%）；煎炒/薯饼/蛋料理214（5.24%）；土豆泥126（3.09%）。

## 重要局限
1. 当前采集第1–6页中有可评分字段的记录，共122条；第3页实际显示第49–71条（23条），第72条未出现在该页结果中，因此仍非125条全量。
2. BBC Good Food 是单一英语平台，存在平台、语言、地域和页面可见度偏差。
3. 页面累计评分数不是浏览量、销量、独立用户数或真实烹饪次数。
4. 缺少逐用户评分记录，不能重算用户级评分分布或人口统计画像。
5. 缺少完整时间序列，不能分析热度随时间变化。
6. 菜式类别为人工编码，不是平台官方分类；应保留编码手册并抽样复核。
7. 当前没有完整配料数据，不能分析配料共现。
8. 菜谱没有明确写出的马铃薯品种保持未知，不根据图片或菜名推断。
