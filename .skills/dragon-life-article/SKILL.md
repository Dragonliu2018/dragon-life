---
name: dragon-life-article
description: 为 Dragon's Life 撰写、迁移或校验人文、展览、旅行、读书、电影和日常随笔。
---

# 生活博客写作

1. 先明确读者和场景。随笔从一个具体细节切入。展览和旅行文章先给出可走的路线，再写每站值得停下来的原因。区分亲历、计划和引述，不虚构作者的经历。
2. 查核开放时间、预约、器物年代等事实，注明适用日期并链接权威来源。只使用适合发布的图片，保留出处。
3. 参考 README 和 src/data/article-schema.ts。目录按中文分类分层，文件名用小写英文和短横线。正文从二级标题开始，短文可无小标题。生成文章填写 aiModel。转载、翻译要注明 origin 和 source。
4. 图片放在文章同名目录，Markdown 使用相对路径。每幅图写清主体和看点。封面从正文照片中选，cover 只写文件名。
5. 运行 npm run check，在手机和桌面宽度检查正文、图注、目录和搜索结果。若获授权提交，使用 bash .skills/dragon-life-article/scripts/commit-article.sh 加文章文件名（不含扩展名）。在独立分支提 PR，遵循用户指定的发布范围。
