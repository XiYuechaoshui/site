/* 商品与门店基础数据（演示数据，价格与库存为示意） */
window.DATA = {
  shop: {
    name: "楼下30",
    slogan: "30 分钟，送到楼下",
    notice: "今日首单立减 2 元 · 满 20 元免运费",
    pickup: "南 3 栋 · 一楼快递柜旁",
    hours: "09:00 – 24:00"
  },
  categories: [
    { id: "late", name: "夜宵备考", desc: "22:00 还开着的货架", art: "noodles" },
    { id: "urgent", name: "应急补货", desc: "缺什么，15 分钟到", art: "medicine" },
    { id: "daily", name: "日用平价", desc: "比超市不贵", art: "water" }
  ],
  products: [
    { id: "p1", cat: "late", name: "老坛酸菜牛肉面", price: 6.5, stock: 32, art: "noodles", hot: true,
      desc: "桶装 122g，开水冲泡 4 分钟。宿舍夜宵的保底选项。", tags: ["22:00 后有货", "销量第 1"] },
    { id: "p2", cat: "late", name: "挂耳黑咖啡（3 袋）", price: 9.9, stock: 18, art: "coffee", hot: true,
      desc: "中深烘，热水冲 150ml，期末周的续命物资。", tags: ["提神", "常与泡面一起买"] },
    { id: "p3", cat: "late", name: "香葱苏打饼干", price: 7.9, stock: 24, art: "biscuit", hot: false,
      desc: "300g 家庭装，咸口，配咖啡不腻。", tags: ["囤货友好"] },
    { id: "p4", cat: "urgent", name: "抽纸 3 层（180 抽）", price: 5.9, stock: 40, art: "tissue", hot: true,
      desc: "一包够用两周，宿舍常备。", tags: ["高频", "随时补"] },
    { id: "p5", cat: "urgent", name: "创可贴（10 片装）", price: 8.9, stock: 15, art: "medicine", hot: false,
      desc: "防水款，打球擦伤、拖鞋磨脚都能用。", tags: ["24h 可送"] },
    { id: "p6", cat: "urgent", name: "数据线 1.5m（Type-C）", price: 19.9, stock: 8, art: "cable", hot: false,
      desc: "边充边用不断线，兼容多数安卓机型。", tags: ["应急", "可当天到"] },
    { id: "p7", cat: "daily", name: "纯净水 550ml", price: 2.0, stock: 60, art: "water", hot: true,
      desc: "整箱买单瓶更划算，单买也能送。", tags: ["平价", "整箱可拼单"] },
    { id: "p8", cat: "daily", name: "红富士苹果（个）", price: 3.5, stock: 26, art: "apple", hot: false,
      desc: "单果 200g 左右，洗好可直接吃。", tags: ["新鲜", "每日补货"] }
  ],
  shipping: { fee: 3, freeAt: 20 },
  slots: ["现在送（25 分钟内）", "18:00–19:00", "21:00–22:00", "22:30 以后"],
  coupons: [
    { id: "new2", name: "首单立减 2 元", amount: 2, min: 0, note: "新用户首单可用" },
    { id: "free", name: "满 20 免运费", amount: 3, min: 20, note: "自动生效，人人可用" }
  ]
};
