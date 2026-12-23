# 大家都怎么做土豆？——热门马铃薯菜谱偏好

- 项目类型：课程结课信息可视化
- 当前数据源：BBC Good Food Potato recipe ideas
- 页面显示合集总量：125条；当前L1采集：122条有可评分字段的菜谱，非完整合集
- L1评分数量合计：5,200；按评分数量加权的总体平均评分约4.53/5（仅描述当前采集快照）
- 评分数量含义：页面累计评分条数，不是浏览量、销量、独立用户数或真实烹饪次数
- 当前阶段：阶段03–04，数据证据核验与D类候选人工复核；尚未通过阶段07/09人工门禁
- 当前分类规则：`potato_dish_form_taxonomy_v1.md`（D01–D13工作规则，D12已撤销并入D04）；边界澄清审查稿见 `potato_dish_form_taxonomy_v1.1_review.md`
- 候选登记：122条全部有登记行，121条有D类候选代码；R106因原页面未发现马铃薯原料而暂不编码，等待人工确认样本排除
- 登记状态：110条页面步骤已核验待人工复核；9条专项边界待复核；1条专项评分数据待核对；1条专项评分精度待核对；1条主题适配性待裁决（R106）
- R068页面证据已在最新登记表匹配；旧文档中“证据未匹配”说法已过时
- 旧七类L2已归档，仅作历史审计；正式D类L2须待122条人工裁决与分类冻结后重算
- 信息图形主逻辑工作假设为03编目型，仍须阶段04按老师五类反事实检验后人工锁定；D01–D13不是信息图形主类型
- 主题边界：不把单一平台样本外推为中国或全球偏好；马铃薯品种/产业/营养背景资料不用于证明菜谱受欢迎程度

## 项目文档
- [00-项目说明](./00-项目说明.md)
- [前期调研 brief](./01-前期调研/brief.md)
- [受众与研究问题](./01-前期调研/受众与研究问题.md)
- [来源地图](./01-前期调研/来源地图.md)
- [主题内容分析](./02-主题内容分析/内容分析.md)
- [概念与分类](./02-主题内容分析/概念与分类.md)
- [大模型协作记录](./02-主题内容分析/大模型协作记录.md)
- [数据集说明](./03-数据搜集/公开数据/数据集说明.md)
- [菜谱数据字典](./03-数据搜集/菜谱数据/potato_recipe_data_dictionary.md)
- [D01–D13分类规则 v1.0](./03-数据搜集/菜谱数据/potato_dish_form_taxonomy_v1.md)
- [D01–D13边界澄清审查稿 v1.1](./03-数据搜集/菜谱数据/potato_dish_form_taxonomy_v1.1_review.md)
- [122条候选重分类登记表](./03-数据搜集/菜谱数据/potato_recipe_reclassification_register_v1.csv)
- [人工终审队列](./03-数据搜集/菜谱数据/potato_manual_adjudication_queue_v1.md)
- [L1菜谱基础表](./03-数据搜集/菜谱数据/potato_recipes_L1_base.csv)
- [饮食标签关系表](./03-数据搜集/菜谱数据/potato_recipe_tags_L1.csv)
- [评分数量排名表 L2](./03-数据搜集/菜谱数据/potato_recipe_ranking_L2.csv)
- [旧七类L2历史快照（不可用于当前图表）](./03-数据搜集/菜谱数据/potato_preference_L2_legacy_7cat.csv)
- [L2当前状态与重算门禁](./03-数据搜集/菜谱数据/potato_preference_L2_status.md)
- [类别编码记录](./03-数据搜集/菜谱数据/potato_category_coding_notes.md)
- [历史F01–F12候选覆盖审计](./03-数据搜集/菜谱数据/potato_taxonomy_structural_review.md)

## 参考链接
- BBC Good Food 合集：https://www.bbcgoodfood.com/recipes/collection/potato-recipes
- Food.com 备选数据字段说明：https://practicaldsc.org/wn25/final-project/datasets/recipes-and-ratings/
- BBC Food 马铃薯烹饪质地背景：https://www.bbc.co.uk/food/potato
