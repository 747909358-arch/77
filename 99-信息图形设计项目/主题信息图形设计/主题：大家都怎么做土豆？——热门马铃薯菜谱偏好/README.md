# 大家都怎么做土豆？——热门马铃薯菜谱偏好

- 项目类型：课程结课信息可视化
- 主题状态：已调整为菜谱偏好分析；马铃薯品种知识作为辅助模块
- 当前主数据源：BBC Good Food Potato recipe ideas
- 当前L1样本：122条可评分菜谱（第1–6页均已采集；第3页显示49–71共23条，第72条未显示），非完整125条合集
- 已采集122条页面评分数量合计5,200；评分数量加权平均评分约4.53/5（不代表完整合集）
- 类别初编码：111条已有七类初始标签（47条既有编码+59条模型辅助初编码+5条页面步骤核验），11条待复核；L2暂定统计以111条为范围，等待人工复核
- 主要分析维度：菜谱类别、评分、评分数量、总用时、难度、饮食标签
- 数据纪律：评分数量不是浏览量、销量或独立用户数；不将单平台样本外推为中国或全球偏好
- 既有品种/产业/营养数据：保留为背景档案，不用于证明菜谱受欢迎程度
- 当前阶段：已确定采用v1.0成品形态主类别规则（12个有效主类别；D12原“煮制土豆配菜”已撤销并入D04），并建立122条候选重分类登记表；122条均已覆盖，R068因原始页面证据未匹配而暂不分类。登记状态：97条待逐条证据复核、9条页面证据已匹配待人工复核、9条页面步骤已核验但有专项边界争议、5条页面步骤已核验待人工复核、1条专项边界待复核（R122）、1条证据不足暂不分类（R068）。当前有24条记录补入正向页面／步骤证据摘要。候选仍待人工终审，不能视为正式L2统计；原七类L2仅保留为历史工作版本。基础主逻辑工作判型为03编目型，待复核后冻结

## 目录
- [前期调研 brief](./01-前期调研/brief.md)
- [受众与研究问题](./01-前期调研/受众与研究问题.md)
- [来源地图](./01-前期调研/来源地图.md)
- [主题内容分析](./02-主题内容分析/内容分析.md)
- [概念与分类](./02-主题内容分析/概念与分类.md)
- [大模型协作记录](./02-主题内容分析/大模型协作记录.md)
- [数据集说明](./03-数据搜集/公开数据/数据集说明.md)
- [菜谱数据字典](./03-数据搜集/菜谱数据/potato_recipe_data_dictionary.md)
- [土豆菜谱成品形态分类规则 v1.0](./03-数据搜集/菜谱数据/potato_dish_form_taxonomy_v1.md)
- [122条菜谱候选重分类登记表 v1.0](./03-数据搜集/菜谱数据/potato_recipe_reclassification_register_v1.csv)
- [菜谱基础表 L1](./03-数据搜集/菜谱数据/potato_recipes_L1_base.csv)
- [饮食标签关系表 L1](./03-数据搜集/菜谱数据/potato_recipe_tags_L1.csv)
- [类别派生统计表 L2（暂定）](./03-数据搜集/菜谱数据/potato_preference_L2_derived.csv)
- [评分数量排名表 L2](./03-数据搜集/菜谱数据/potato_recipe_ranking_L2.csv)
- [类别编码复核清单](./03-数据搜集/菜谱数据/potato_recipe_coding_review.csv)
- [F01–F12候选分类覆盖审计](./03-数据搜集/菜谱数据/potato_taxonomy_coverage_audit.md)
- [122条菜谱全量候选编码审查表](./03-数据搜集/菜谱数据/potato_recipe_candidate_coding_review_122.csv)
- [分类体系结构审查](./03-数据搜集/菜谱数据/potato_taxonomy_structural_review.md)
- [候选分类覆盖审计明细 CSV](./03-数据搜集/菜谱数据/potato_taxonomy_coverage_audit.csv)
- [数据逻辑判型与裁决](./02-主题内容分析/数据逻辑判型与裁决.md)
- [类别编码记录与人工复核要求](./03-数据搜集/菜谱数据/potato_category_coding_notes.md)

## 参考链接
- BBC Good Food 合集：https://www.bbcgoodfood.com/recipes/collection/potato-recipes
- Food.com 备选数据字段说明：https://practicaldsc.org/wn25/final-project/datasets/recipes-and-ratings/
- BBC Food 马铃薯烹饪质地背景：https://www.bbc.co.uk/food/potato
