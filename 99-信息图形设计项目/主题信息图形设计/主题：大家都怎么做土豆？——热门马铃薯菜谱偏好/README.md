# 大家都怎么做土豆？——热门马铃薯菜谱偏好

- 项目类型：课程结课信息可视化
- 主题状态：已调整为菜谱偏好分析；马铃薯品种知识作为辅助模块
- 当前主数据源：BBC Good Food Potato recipe ideas
- 当前L1样本：99条可评分菜谱（第1、2、4、5、6页）；第3页尚缺，非完整125条合集
- 新增52条（第4—6页）暂标“待人工编码”；当前L2统计仍只反映原47条已编码样本
- 主要分析维度：菜谱类别、评分、评分数量、总用时、难度、饮食标签
- 数据纪律：评分数量不是浏览量、销量或独立用户数；不将单平台样本外推为中国或全球偏好
- 既有品种/产业/营养数据：保留为背景档案，不用于证明菜谱受欢迎程度
- 当前阶段：前期调研与数据扩充；待补第3页并完成新增记录的人工类别编码，再重算L2；主逻辑、表现标签、叙事策略和画风尚未最终锁定

## 目录
- [前期调研 brief](./01-前期调研/brief.md)
- [受众与研究问题](./01-前期调研/受众与研究问题.md)
- [来源地图](./01-前期调研/来源地图.md)
- [主题内容分析](./02-主题内容分析/内容分析.md)
- [概念与分类](./02-主题内容分析/概念与分类.md)
- [大模型协作记录](./02-主题内容分析/大模型协作记录.md)
- [数据集说明](./03-数据搜集/公开数据/数据集说明.md)
- [菜谱数据字典](./03-数据搜集/菜谱数据/potato_recipe_data_dictionary.md)
- [菜谱基础表 L1](./03-数据搜集/菜谱数据/potato_recipes_L1_base.csv)
- [饮食标签关系表 L1](./03-数据搜集/菜谱数据/potato_recipe_tags_L1.csv)
- [类别派生统计表 L2](./03-数据搜集/菜谱数据/potato_preference_L2_derived.csv)

## 参考链接
- BBC Good Food 合集：https://www.bbcgoodfood.com/recipes/collection/potato-recipes
- Food.com 备选数据字段说明：https://practicaldsc.org/wn25/final-project/datasets/recipes-and-ratings/
- BBC Food 马铃薯烹饪质地背景：https://www.bbc.co.uk/food/potato
