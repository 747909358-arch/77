# 菜谱数据字典与逻辑定稿 v2｜L0–L3 数据血缘

更新日期：2026-12-25  
项目：大家都怎么做土豆？——热门马铃薯菜谱偏好  
当前正式分析样本：121条；原始L1快照：122条；R106排除。

> 本文件为当前数据字典与逻辑口径的权威版本。旧版 `potato_recipe_data_dictionary.md` 保留作过程档案，其“L2待生成/5,200条评分数”等旧状态不再适用。

## 1. 数据范围与口径
- 来源：BBC Good Food Potato recipe ideas合集及对应单条菜谱页面。
- 采集日期：2026-12-22。
- 合集页面显示125个结果；L1收录122条可评分菜谱快照。已核实1条“How to roast potatoes”为教学文章而非独立菜谱；另2条差异未定位，不补造。
- 主题有效样本：121条。R106因原页面配料和步骤均未出现马铃薯，由项目负责人确认排除；R106保留在L1及审计记录中，不赋D类代码。
- 有效类别：D01–D11与D13，共12类；D12已撤销并入D04。
- 累计评分数量合计5,195；页面评分算术平均4.4694/5；评分数量加权平均4.5248/5；平均总用时70.69分钟。
- “累计评分数量”是页面累计评分条目数，不是浏览量、销量、独立用户数或实际烹饪次数。

## 1.1 五类并行反事实检验与唯一主逻辑

| 信息逻辑类型 | 若采用该逻辑，数据需要怎样组织 | 本项目是否符合 | 判断 |
|---|---|---|---|
| 编年型 | 以明确时间顺序、阶段或时间变化为主要阅读骨架 | 否。当前数据是2026-12-22的单次采集快照，没有完整时间序列 | 不选 |
| 层级型 | 以稳定的父子层级、从属关系或多层分类树组织内容 | 否。12个D类是同层级的成品形态类别，不构成父子层级 | 不选 |
| 编目型 | 先建立平级类别，再将具体记录归入类别并供读者检索、浏览 | 是。121条菜谱按最终成品形态归入12类，并提供类别图鉴与菜谱索引 | 唯一主逻辑：03 编目型 |
| 字母表型 | 以字母、索引码或固定序列作为主要查找入口 | 否。英文菜名与D编号只是标签，不承担主导航逻辑 | 不选 |
| 地理图型 | 以空间基底、空间对象、空间属性及空间关联/派生关系组织数据 | 否。样本无可用地理位置字段，不存在需要表达的空间分布 | 不选 |

唯一主逻辑结论：03 编目型。表现形式标签为主要01混合型信息图形、辅助06比较型信息图形。D01–D13是菜谱成品形态分类代码，不是五类信息逻辑或表现形式标签。由于本项目不是地理图型，不适用空间基底/空间对象/空间属性/空间关联四类拆解。

## 2. L0–L3 七字段血缘总表

| dataset_id | data_level | source_dataset_id | record_grain | transformation | evidence_status | source_reference |
|---|---|---|---|---|---|---|
| POTATO-BBC-L0-SOURCE | L0 | BBC Good Food Potato recipe ideas | 合集页面/单条菜谱页面 | 记录来源URL、页面可见字段与采集快照；未将原站照片或完整正文复制为公开资产 | 来源页面可追溯；合集125与L1 122的2条差异仍未定位 | `https://www.bbcgoodfood.com/recipes/collection/potato-recipes` |
| POTATO-BBC-L1-RECIPES | L1 | POTATO-BBC-L0-SOURCE | 一行一条可评分菜谱 | 人工转录并保留原始页面字段 | 122条原始快照；不覆盖 | `03-数据搜集/菜谱数据/potato_recipes_L1_base.csv` |
| POTATO-BBC-L1-TAGS | L1 | POTATO-BBC-L1-RECIPES | 一行一条菜谱—饮食标签关系 | 将页面多值饮食标签拆为关系记录 | 133条关系记录；允许一条菜谱对应多个标签 | `03-数据搜集/菜谱数据/potato_recipe_tags_L1.csv` |
| POTATO-BBC-L1-ADJUDICATION | L1人工终审 | POTATO-BBC-L1-RECIPES | 一行一条菜谱 | 根据菜谱页面配料/步骤证据进行样本资格与D类人工终审 | 121条纳入，R106排除；开放待复核0 | `03-数据搜集/菜谱数据/potato_recipe_reclassification_register_v1.csv` |
| POTATO-BBC-L1-FROZEN-CODE | L1冻结编码 | POTATO-BBC-L1-ADJUDICATION | 一行一条菜谱 | 将人工终审结果固化为D类代码与纳入/排除状态 | 122条登记；121条有效编码，R106排除；保留版本 | `03-数据搜集/菜谱数据/potato_recipe_Dcode_frozen_v1.csv` |
| POTATO-BBC-L2-CATEGORY | L2 | POTATO-BBC-L1-FROZEN-CODE | 一行一个有效D类 | 按D类聚合菜谱数、评分数量、占比、均值、加权均值与用时 | 12行；类别菜谱数合计121，累计评分数合计5,195 | `03-数据搜集/菜谱数据/potato_preference_L2_category_summary_v1.csv` |
| POTATO-BBC-L2-RANK | L2 | POTATO-BBC-L1-RECIPES | 一行一条有效菜谱 | 按累计评分数量降序排名 | 121行有效样本；不改变L1原始顺序 | `03-数据搜集/菜谱数据/potato_preference_L2_recipe_ranked_v1.csv` |
| POTATO-BBC-L2-TOP10 | L2 | POTATO-BBC-L2-RANK | 一行一条Top10菜谱 | 从完整排行取前10条 | 10行；累计评分数量合计2,996 | `03-数据搜集/菜谱数据/potato_preference_L2_top10_v1.csv` |
| POTATO-BBC-L3-VISUAL | L3 | POTATO-BBC-L2-CATEGORY / POTATO-BBC-L2-TOP10 | 一张图表或一张最终长图 | 将冻结L2转为4组图表、12类图鉴、Top10与最终长图 | v9.1已由项目负责人认可；二进制文件本体尚待GitHub上传 | `05-装配初稿与12极轮盘终测/历史版本/最终完成稿文件登记.md` |

## 3. L1基础菜谱表字段字典（与CSV表头逐项一致）

| 字段 | 类型 | 含义 | 单位/口径 |
|---|---|---|---|
| recipe_id | 字符串 | 项目内部主键 | R001–R122，唯一 |
| recipe_name_original | 字符串 | 页面菜谱原名 | 保留英文原文 |
| dish_category_manual | 名义型 | 早期人工类别字段 | 历史字段，不作为当前正式D类代码 |
| rating_out_of_5 | 数值 | 页面显示平均评分 | 0–5分 |
| rating_count | 整数 | 页面累计评分条数 | 条；不是浏览量/销量/人数 |
| total_time_minutes | 整数 | 页面显示总用时 | 分钟 |
| difficulty_original | 文本 | 页面难度原文 | 保留页面标签，不擅自转为数值分 |
| source_page | 整数 | 合集分页编号 | 1–6 |
| source_site | 字符串 | 来源平台 | BBC Good Food |
| collection_name | 字符串 | 合集名称 | Potato recipe ideas |
| collection_total_listed | 整数 | 合集页面显示结果数 | 125（采集快照） |
| category_coding_status | 文本 | 早期类别编码状态 | 历史审计字段 |
| category_coding_note | 文本 | 早期类别编码说明 | 历史审计字段 |

冻结编码表 `potato_recipe_Dcode_frozen_v1.csv` 使用独立字段：recipe_id、recipe_name_original、dish_form_code、dish_form_category、assignment_status、evidence_url、evidence_summary、verified_cooking_method_tags、verified_meal_role_tags、verified_meal_occasion_tags、verified_product_subtype_tags。R106在该表中保留排除状态，不赋D类代码。

## 4. 正式D类分类结果与有效样本

| D类 | 正式类别名称 | 菜谱数 | 样本占比 |
|---|---|---:|---:|
| D01 | 汤羹 | 14 | 11.57% |
| D02 | 完整肉鱼土豆主菜 | 16 | 13.22% |
| D03 | 派／塔／焗烤与复合烘焙菜 | 25 | 20.66% |
| D04 | 整颗／块状土豆菜式 | 25 | 20.66% |
| D05 | 咖喱／炖煮 | 7 | 5.79% |
| D06 | 成型薯饼／土豆蛋料理 | 11 | 9.09% |
| D07 | 土豆泥／泥状土豆制品 | 7 | 5.79% |
| D08 | 薯条／薯角／脆薯制品 | 5 | 4.13% |
| D09 | 沙拉 | 4 | 3.31% |
| D10 | 面食／土豆面团主食／饺类 | 4 | 3.31% |
| D11 | 面包／发酵烘焙 | 2 | 1.65% |
| D13 | 土豆片底的nachos／分享拼盘 | 1 | 0.83% |
| **合计** | **12类** | **121** | **100.00%** |

D11（n=2）与D13（n=1）为小样本；类别均值仅作描述性统计。

## 5. L2文件字段与派生计算口径
类别汇总CSV的主要字段：dish_form_code、dish_form_category、recipe_n、recipe_share、rating_count_sum、rating_count_share、mean_rating、rating_count_weighted_mean、mean_total_time_minutes、median_total_time_minutes、min_total_time_minutes、max_total_time_minutes、small_sample_flag。

Top10 CSV字段：rank_by_rating_count、recipe_id、recipe_name_original、dish_form_code、dish_form_category、rating_out_of_5、rating_count、total_time_minutes、difficulty_original、source_page、source_site、evidence_url。

计算口径：
- 类别菜谱数：按有效样本中recipe_id去重计数。
- 类别累计评分数量：类别内rating_count求和。
- 菜谱数量占比：`category_recipe_n / 121 × 100%`。
- 累计评分数量占比：`category_rating_count_sum / 5195 × 100%`。
- 页面评分算术平均：类别内rating_out_of_5的算术平均。
- 评分数量加权平均：`Σ(rating_out_of_5 × rating_count) / Σ(rating_count)`。
- 平均总用时：类别内total_time_minutes的算术平均，单位分钟。
- Top10：按rating_count降序；排名与原始采集顺序分开保存。

## 5.1 长尾保留与隐藏说明

- 正式L2类别汇总包含全部12个有效D类；D11（n=2）与D13（n=1）未合并、未删除，在图鉴与统计中保留并标记小样本。
- 4组类别统计图使用全部121条有效样本计算，不只使用Top10。
- Top10卡片只展示评分数量排名前10条；其余111条没有从L1/L2中删除，完整121条排行仍保存在L2完整排行CSV中。
- 类别占比的分母分别固定为121条有效菜谱和5,195条累计评分数量；不得以Top10分母替代。
- 唯一排除记录为R106，原因是原页面配料与步骤均未出现马铃薯；R106保留在L1与审计记录中，不赋D类代码。
- 由于单平台样本和小样本类别的限制，不将长尾类别的高低均值解释为稳定偏好或因果关系。

## 6. 质量控制与限制
1. 不覆盖L1原始快照；任何纠错建立新版本并保留历史。
2. 122条L1与121条有效分析样本必须分开表述。
3. R106保留L1，不赋D类代码，不计入121分母。
4. BBC合集显示125个结果，L1收录122条；另2条覆盖差异未定位，不补造记录。
5. 不把评分数量解释为浏览量、销量、独立用户数或真实烹饪次数。
6. 不从单一平台便利样本推断全民、地域或全球饮食偏好。
7. 不将AI生成的水彩插画作为来源图片或数值证据。

## 7. 许可与公开范围
项目负责人于2026-12-23明确确认：整理后的菜谱结构化数据可公开发布到GitHub。该确认不扩展至BBC原站照片或完整菜谱正文。详细边界见`03-数据搜集/BBC_Good_Food_许可范围核验记录.md`。当前仓库未附许可文件原文，不声称已独立审阅书面许可全文。

## 8. 权威文件
- L1原始快照：`potato_recipes_L1_base.csv`。
- 冻结编码：`potato_recipe_Dcode_frozen_v1.csv`。
- L2类别汇总：`potato_preference_L2_category_summary_v1.csv`。
- L2完整排行：`potato_preference_L2_recipe_ranked_v1.csv`。
- L2 Top10：`potato_preference_L2_top10_v1.csv`。
- L2计算说明：`potato_preference_L2_methodology.md`。
- v9.1视觉成品登记：`05-装配初稿与12极轮盘终测/历史版本/最终完成稿文件登记.md`。

以上文件共同构成当前正式数据链。历史旧七类汇总仅供审计，不用于v9.1图表。
