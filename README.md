<div align="center">

# 🏯 gangxu-if

### 《风暴前夜：光绪》 · 本地完整复刻

*一摺一斷，借力者終受其累*

以光緒為主角的晚清架空敘事策略遊戲 —— 扮演皇帝，在五幕風暴中尋找平衡。

![Version](https://img.shields.io/badge/version-V0.80-gold)
![Game](https://img.shields.io/badge/genre-互動敘事·策略-8B0000)
![Acts](https://img.shields.io/badge/五幕-戰敗餘波→風暴爆發-2F4F4F)
![Endings](https://img.shields.io/badge/結局-37%20種-4B0082)
![Offline](https://img.shields.io/badge/運行-全離線%20·%20單頁靜態-success)

</div>

---

## ✨ 简介

五幕互動敘事策略遊戲：甲午戰敗後，你在帘影与朝堂之间批紅決策——

> 🌊 **第一幕 · 戰敗餘波** → 🐣 **第二幕 · 維新窗口** → ⚔️ **第三幕 · 宮廷反撲** → 🏗️ **第四幕 · 新政擴張** → 🔥 **第五幕 · 風暴爆發**

- 📜 **批紅制**：點選左批/右批印章，滑動批紅，一道道摺子決定國運
- 🎚️ **14 項數值**：朝局 / 民望 / 兵權 / 國本明面可見，太后猜忌 / 維新信任 / 革命火種等十項暗線湧動
- ⚠️ **危機系統**：數值觸界引發危機，兩摺之內不能轉圜即遭反噬
- 🎭 **37 種結局**：保皇 / 立憲 / 共和 / 軍政府 / 分裂 / 托管 / 退場……終局政體由你的執政軌跡決定
- 🗂️ **雙文本模式**：白話「普通文」與文言「奏牘文」隨時切換，附晚清百科詞條貼黃
- 💾 自動存檔 · 內置調試面板（自動整局 / 插卡 / 直達任意結局）

## 🚀 快速开始

```bash
# 任意静态服务器，以仓库根为站点根即可
python3 -m http.server 4173
# 打开 http://localhost:4173
```

无构建、无依赖、全离线——克隆即玩。

## 📁 目录结构

```
gangxu-if/
├── index.html      # 入口（React 单页应用）
├── assets/         # 打包产物 JS/CSS
├── portraits/      # 人物印画像 ×112
├── slices/         # 结局报纸插图
├── ui/             # 标题图 / 报头 / 季节横幅 / 印章 / 装饰
└── fonts/          # 游戏衬线字体
```

## 📊 数据全档

游戏全部内容与规则的机器可读数据（199 张卡牌双文本全文、选项数值效果、37 结局、引擎规则、界面布局）已另行提取为一份结构化 JSON：`guangxu-game-complete.json`（见 Release）。

## 🙏 致谢

本仓库为个人学习用途的**本地镜像复刻**，全部游戏内容与美术归原作者所有。

- 原作在线游玩：**[https://guangxu-if.vercel.app/](https://guangxu-if.vercel.app/)**
- 作者：**[@Linkc](https://x.com/Linkc)**

<div align="center">

*若你喜欢这款游戏，请到原站体验并支持作者。*

</div>
