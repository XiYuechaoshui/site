# 楼下30 · 校园小店网站

电子商务课程第 4 组项目：一个介绍「楼下30」小店、展示在卖商品并可以走完下单流程的静态商店网站。纯 HTML / CSS / JS，无后端、无外部依赖，双击页面或任意静态托管都能跑。

## 页面

| 文件 | 作用 |
|---|---|
| `index.html` | 首页：店铺介绍、三个场景入口、今日主推、全部商品（支持搜索） |
| `category.html?cat=late` | 分类列表：`late` 夜宵备考 / `urgent` 应急补货 / `daily` 日用平价 / `all` 全部，也可搜索 |
| `product.html?id=p1` | 商品详情：数量选择、评价样例、加购与立即下单 |
| `about.html` | 关于小店：小店故事、卖什么、服务承诺、门店信息、常见问题、团队 |
| `cart.html` | 购物车：加减数量、运费、首单立减、合计 |
| `checkout.html` | 确认订单：楼栋、手机号、配送时段、备注 |
| `orders.html` | 我的订单：已下单 → 拣货中 → 配送中 → 已送达，可「模拟推进」 |
| `me.html` | 我的：收货信息、订单入口、优惠券、小店信息 |
| `404.html` | 找不到页面时的跳转页 |

## 商品（演示数据，改 `assets/data.js` 即可换）

- 夜宵备考：老坛酸菜牛肉面 ¥6.5、挂耳黑咖啡（3 袋）¥9.9、香葱苏打饼干 ¥7.9
- 应急补货：抽纸 3 层（180 抽）¥5.9、创可贴（10 片装）¥8.9、Type-C 数据线 1.5m ¥19.9
- 日用平价：纯净水 550ml ¥2、红富士苹果（个）¥3.5

## 本地预览

```bash
cd site   # 或本目录
python -m http.server 8100
# 打开 http://127.0.0.1:8100/
```

## 数据与限制

- 购物车：`localStorage.lx30_cart`；订单：`localStorage.lx30_orders`；收货信息：`localStorage.lx30_addr`
- 清空演示数据：浏览器控制台执行 `localStorage.clear()`
- 支付、登录、真实库存与后台均未接入；商品图是本地保存的实拍照片（来自 Pexels 免费图库）
- 课程项目演示站点，价格、库存、评价均为示意，不构成真实销售

## 目录

```
.
├─ index.html / category.html / product.html / about.html
├─ cart.html / checkout.html / orders.html / me.html / 404.html
├─ favicon.svg
└─ assets/
   ├─ style.css   版式（移动端优先，900px 断点切桌面端 1180 栅格）
   ├─ data.js     门店、分类、商品、运费、时段数据
   ├─ art.js      商品实拍图映射（离线可用）
   └─ app.js      购物车 / 订单 / 地址逻辑
```

> 部署：所有页面用相对路径，可直接发布到 GitHub Pages 等任意静态托管；`.nojekyll`、`_headers`、`_redirects` 已保留。

## 图片

- 商品与门店照片来自免费图库 [Pexels](https://www.pexels.com/)，已下载到 `assets/img/`（noodles / coffee / biscuit / tissue / bandage / cable / water / apple / store），不依赖外链，断网也能显示。
- 商品卡片与详情页使用 `object-fit: cover` 裁切，换图时覆盖同名文件即可；插画映射写在 `assets/art.js`。
- 照片仅作课程作业展示，不用于商业用途。
