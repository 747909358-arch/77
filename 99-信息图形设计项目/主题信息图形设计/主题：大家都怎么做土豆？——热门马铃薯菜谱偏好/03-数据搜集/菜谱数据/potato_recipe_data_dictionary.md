# 菜谱数据字典与血缘｜BBC Good Food 采集样本

更新日期：2026-12-23
采集日期：2026-12-22（据项目负责人确认，并已写入来源与许可登记表）

## 1. 数据范围与状态
- 来源：BBC Good Food 的 Potato recipe ideas 合集分页。
- 合集页面显示 125 条；当前 L1 采集 122 条具有可评分字段的菜谱，不代表完整 125 条合集。已确认其中至少1条“How to roast potatoes”为教学文章而非独立菜谱；其余2条未收录结果仍待逐条定位。
- L1 记录评分数量合计 5,200；按评分数量加权的总体平均评分约 4.53/5。该数值仅描述当前采集快照。
- 评分数量是页面累计评分条数，不是浏览量、销量、独立用户数或真实烹饪次数。
- 采集的准确日期应以当时采集记录为准；仓库修改日期不能替代采集日期。

## 2. 文件清单与记录粒度

| 文件 | 层级/性质 | 一行代表什么 | 当前用途 |
|---|---|---|---|
| `potato_recipes_L1_base.csv` | L1 | 一条菜谱 | 原始采集快照；122条；不覆盖 |
| `potato_recipe_tags_L1.csv` | L1 | 一条菜谱与一个饮食标签的关系 | 多值饮食标签拆行 |
| `potato_recipe_reclassification_register_v1.csv` | 人工终审登记与证据记录 | 一条菜谱 | 122条记录；121条已人工终审纳入并赋D类，R106排除；含辅助标签规范化字段；仍是过程登记，不是冻结版编码表 |
| `potato_recipe_candidate_coding_review_122.csv` | 历史审查 | 一条菜谱 | F01–F12旧候选映射审计，不作为当前分类规则 |
| `potato_taxonomy_structural_review.md` | 历史审查 | 一次结构审查 | F01–F12旧体系问题记录，供追溯 |
| `potato_dish_form_taxonomy_v1.md` | 工作规则 | 一套分类规则 | D01–D13规则v1.0；D12已撤销 |
| `potato_dish_form_taxonomy_v1.1_review.md` | 审查稿 | 一套边界澄清建议 | 解释D03/D04/D06/D11/D13边界；主类别人工终审已完成，辅助标签值域已规范化；仍非冻结编码手册 |
| `potato_manual_adjudication_queue_v1.md` | 人工裁决队列 | 一条重点争议/例外 | 汇总专项边界、评分和样本资格裁决 |
| `potato_recipe_ranking_L2.csv` | L2 | 一条菜谱 | 按评分数量排序；122条；类别旧字段标为legacy并附D类候选 |
| `potato_preference_L2_legacy_7cat.csv` | 历史L2 | 一个旧类别 | 旧七类汇总，分母5,135；不可用于当前图表 |
| `potato_preference_L2_status.md` | 状态说明 | 当前L2状态 | 说明正式D类L2的重算门禁 |
| `potato_preference_L2_derived.csv` | 正式D类L2 | 一个有效D类别 | 人工终审/冻结前不生成 |

## 3. 当前D类人工终审状态

| 状态 | 条数 |
|---|---:|
| 人工终审确认并纳入正式分类 | 121 |
| 一般待复核 | 0 |
| 专项边界待复核 | 0 |
| 评分专项待核对 | 0 |
| 样本资格排除（R106） | 1 |
| **L1登记总记录** | **122** |

- L1原始采集快照保留122条；R106不纳入土豆主题有效分析样本，但保留在L1中用于来源审计。
- 121条有效样本均已完成用户人工终审分类，使用D01–D11与D13共12个有效类别；D12已撤销并入D04。
- 当前人工分类与专项核验已完成，但阶段04尚未冻结；本节状态不等于正式L2已生成。
- 下方候选代码数量表是候选登记历史快照，不能作为当前正式分类分布或图表数据。

### 当前人工终审代码数量（仅作登记表一致性核对，不是正式L2）

| 代码 | 已确认条数 |
|---|---:|
| D01 | 14 |
| D02 | 16 |
| D03 | 25 |
| D04 | 25 |
| D05 | 7 |
| D06 | 11 |
| D07 | 7 |
| D08 | 5 |
| D09 | 4 |
| D10 | 4 |
| D11 | 2 |
| D13 | 1 |
| **纳入合计** | **121** |
| R106（排除，不赋D类） | 1 |

D12已撤销并并入D04，当前有效类别为D01–D11与D13，共12类。以上数字仅核对当前人工终审登记表的编码数量；阶段04冻结前不作为正式L2或类别比例图数据。

## 4. L0–L3 数据血缘
| dataset_id | data_level | source_dataset_id | record_grain | transformation | evidence_status | source_reference |
|---|---|---|---|---|---|---|
| POTATO-BBC-L1-001/006 | L1 | BBC Good Food 合集分页 | 一行一条可评分菜谱 | 页面字段转录与标准化 | 页面列表字段直接转录 | https://www.bbcgoodfood.com/recipes/collection/potato-recipes |
| POTATO-BBC-TAGS-001 | L1 | POTATO-BBC-L1-001/006 | 一行一条菜谱—标签关系 | 将多值饮食标签拆为多行 | 页面字段转录与关系拆分 | 同上 |
| POTATO-BBC-REVIEW-001 | 人工终审登记 | POTATO-BBC-L1-001/006 | 一行一条菜谱 | 页面步骤核验、D类人工终审及辅助标签整理 | 121条已确认纳入，R106排除；过程登记尚未冻结 | `potato_recipe_reclassification_register_v1.csv` |
| POTATO-BBC-RANK-001 | L2 | POTATO-BBC-L1-001/006 | 一行一条菜谱 | 按rating_count降序排序；并列使用竞赛排名 | 公式派生 | 本项目L1基础表 |
| POTATO-BBC-CATEGORY-L2 | L2 | POTATO-BBC-L1-001/006 | 一行一个D类 | 分类聚合、均值、加权均值、占比 | **待人工冻结后生成** | 本项目L1及冻结编码表 |

## 5. 字段字典：L1基础表
| 字段 | 类型 | 含义 | 单位/口径 |
|---|---|---|---|
| recipe_id | 字符串 | 项目内部主键 | R001–R122 |
| recipe_name_original | 字符串 | 页面菜谱原名 | 保留英文 |
| dish_category_manual | 名义型 | 旧类别字段 | 仅作历史字段，不代表D类终审 |
| rating_out_of_5 | 数值 | 页面平均星级 | 0–5分 |
| rating_count | 整数 | 页面累计评分条数 | 条，不是浏览量/销量/人数 |
| total_time_minutes | 整数 | 页面总用时 | 分钟 |
| difficulty_original | 名义型 | 页面难度 | 保留原始英文 |
| source_page | 整数 | 合集分页 | 1–6 |
| source_site | 字符串 | 来源平台 | BBC Good Food |
| collection_name | 字符串 | 合集名称 | Potato recipe ideas |
| collection_total_listed | 整数 | 页面显示合集总数 | 当前采集快照显示125 |
| category_coding_status | 名义型 | 旧类别编码状态 | 历史状态字段 |
| category_coding_note | 文本 | 旧编码说明 | 历史说明字段 |

## 6. 候选登记表字段说明
- `proposed_dish_form_code_v1` / `proposed_dish_form_category_v1`：D类候选代码/名称，不等于最终人工编码。
- `assignment_status`：当前候选复核状态。
- `candidate_basis`：候选来源类型（提案已有映射、旧类推导、专项边界等）。
- `evidence_status`：页面证据匹配、评分差异或边界问题。
- `decision_note`：候选判断及后续复核说明。
- `evidence_url` / `evidence_summary`：原菜谱页面与步骤证据。
- `verified_cooking_method_tags`：页面步骤明确支持的烹饪方式多标签；受控值包括boiling、roasting、deep_frying、air_frying、pan_frying、baking、stewing、mashing、grilling、steaming、microwaving、poaching、fermenting、mixed、unknown。
- `verified_meal_role_tags`：页面明确支持的餐桌角色多标签；受控值为main、side、snack_share、sauce_dip、unknown。
- `verified_meal_occasion_tags`：页面明确说明的用餐场景多标签，如brunch；不混入餐桌角色。
- `verified_product_subtype_tags`：页面明确说明的成品子类多标签，如bread；不混入餐桌角色。
- `evidence_detail_status`：页面核验与评分快照补充说明。

## 7. L2计算口径（冻结后使用）
- 菜谱数：类别内recipe_id去重计数。
- 评分数合计：类别内rating_count求和。
- 平均评分：类别内rating_out_of_5算术平均。
- 评分数加权平均：`Σ(rating_out_of_5 × rating_count) / Σ(rating_count)`。
- 平均用时：类别内total_time_minutes算术平均。
- 评分数占比：类别评分数合计 ÷ 明确声明的有效样本评分数总和 × 100%。
- 未分类/排除样本必须单独披露；不得默默计入“其他”。
- 当前旧七类L2已归档，正式D类L2待人工终审和冻结后计算。

## 8. 重要局限
1. 当前为单一英语平台的可评分菜谱采集样本，存在平台、语言、地域和页面可见度偏差。
2. 122条不是页面显示的完整125条合集；至少1条教学内容未作为菜谱采集，另2条差异未逐条确认。
3. 评分数不是浏览量、销量、独立用户数或实际烹饪次数。
4. 无逐用户评分记录，不能重算用户级评分分布或人口统计画像。
5. 缺少完整时间序列，不能分析热度随时间变化。
6. 菜谱成品形态分类是项目人工编码，不是BBC官方分类。
7. 未有页面证据的马铃薯品种保持未知，不根据图片或菜名推断。


## 9. 已确认的信息组织逻辑与表现形式标签
项目负责人于2026-12-23明确确认：
- 主信息组织逻辑：03 编目型。
- 主要表现形式标签：01 混合型信息图形。
- 辅助表现形式标签：06 比较型信息图形。

D01–D13是菜谱最终成品形态分类代码，与信息组织逻辑和表现形式标签不同层级，不得混用。正式D类L2仍须在阶段04冻结后另行生成。


## 10. 本轮一致性核验补充（2026-12-23）
- L1主表122行、唯一recipe_id 122；13个字段均无空值。
- 分类登记表122行、唯一recipe_id 122，与L1的recipe_id双向完全匹配；121条状态为“人工终审已确认-纳入正式分类”，R106一条状态为“主题适配性已裁决-排除出主题分析样本”。
- 当前人工终审代码数量为D01 14、D02 16、D03 25、D04 25、D05 7、D06 11、D07 7、D08 5、D09 4、D10 4、D11 2、D13 1，合计121；R106不赋D类。该计数用于登记表核对，不等于已冻结的正式L2。
- potato_recipe_tags_L1.csv有133条菜谱—饮食标签关系，涉及88个recipe_id；它是多值关系表，不要求每条菜谱都有饮食标签。
- 评分数量排名表122行，评分数量降序排列；逐条评分、评分数量、总用时与L1一致。它只是一条菜谱一行的排名表，不是类别汇总表。

### 冻结前仍需处理的字段口径
- 辅助标签值域已按2026-12-23项目负责人确认完成规范化；具体迁移规则与行数见第11节。
- 当前尚未发现单独保存的冻结版121条最终编码表；potato_recipe_reclassification_register_v1.csv仍是含候选字段命名的过程登记表。阶段04冻结时应另存版本化最终编码表，不覆盖L1和过程登记。


## 11. 辅助标签规范化更新（2026-12-23）
- 分类登记表共122条，新增用餐场景与成品子类字段。
- 6条brunch迁入verified_meal_occasion_tags（含排除记录R106）；1条bread迁入verified_product_subtype_tags（R096）。
- 1条snack统一为snack_share（R112）；1条dip统一为sauce_dip（R059）；6条not_verified统一为unknown（R001、R003、R007、R008、R012、R013）。
- 烹饪方式poaching（2条）与fermenting（2条）纳入受控值。
- 以上修改只涉及辅助标签字段，不改变D类裁决、L1或样本范围。


## 12. 样本覆盖与网站使用条款补充（2026-12-23）
- BBC Good Food合集页面显示125个结果；本项目L1为122条可评分菜谱记录。2026-12-23复核第2组页面，23条菜谱与L1第2组23条逐条对应，另有“How to roast potatoes”教学文章未作为独立菜谱纳入；第3–6组本轮未能稳定加载，剩余2条未收录结果的身份和原因仍未确认。
- 不得据此把L1扩写为125条，也不得推测缺失条目的名称或评分。
- 2026-12-23核对Immediate Media《Terms and Conditions》：https://www.immediate.co.uk/terms-and-conditions/。条款第5、9、10条涉及个人非商业使用、网站材料的知识产权以及未经书面许可不得复制、存储到其他网站、分发、再发布、修改或公开展示。
- 项目负责人于2026-12-23明确确认，已取得将整理后的菜谱数据公开发布在GitHub的许可；据此该项公开发布阻塞解除。该确认不扩展至原站照片或整段菜谱正文。


## 13. GitHub公开发布许可确认（2026-12-23）
- 项目负责人明确确认，已获得许可，且许可范围包含将整理后的菜谱数据公开发布在GitHub。
- 整理后的菜谱数据公开发布不再列为阻塞事项。
- 原站照片、整段菜谱正文等不在本次确认的明确范围内，不据此推定获准。
- 本轮按项目负责人陈述登记，未检查许可原件；后续若取得许可文件副本，可补充归档以便审计。


## 14. 第二批合集页面覆盖复核（2026-12-23）
- BBC合集第2批页面可见23条菜谱卡片及1条“How to roast potatoes”教学文章卡片；23条菜谱名称与L1 source_page=2逐条匹配。
- 教学文章不是独立菜谱，不纳入L1；页面中付费提示不等同于非菜谱。
- 第3–6批本轮访问未能稳定加载，剩余2条覆盖差异继续标记为待核实；不补造记录。
