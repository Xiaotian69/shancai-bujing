# 山财步径

山西财经大学迎泽、坞城校区的 Android 校园路线工具。选两个校园路标，山财步径会把它们接入操场环线，并回到起点。想走自己的路线，也可以在校区示意图上逐点绘制。选路、预览和保存均可离线使用。

[查看版本与安装包](https://github.com/Xiaotian69/shancai-bujing/releases) · [从源码构建](docs/build-guide.md) · [校园路线数据](docs/campus-route-data.md)

v1.0.2 可在手绘地图上按楼名快速放大。路线模拟直接打开本地路线列表，默认使用配速，地图上的标记会沿路线移动。

## 界面预览

<table>
  <tr><th>北校 · 迎泽</th><th>南校 · 坞城</th><th>手动绘制</th></tr>
  <tr>
    <td><img src="docs/images/yingze-route.png" alt="迎泽校区求真楼经体育场的闭环路线" width="240"></td>
    <td><img src="docs/images/wucheng-route.png" alt="坞城校区修德楼与北院操场的路线预览" width="240"></td>
    <td><img src="docs/images/manual-drawing.png" alt="在离线校园示意图上手动绘制闭环" width="240"></td>
  </tr>
</table>

## 安装前看系统版本

| 系统 | 支持情况 |
| --- | --- |
| Android | **Android 9（API 28）及以上**。提供 **arm64-v8a** APK，目标 SDK 为 Android 16（API 36）。 |
| iOS / iPadOS | **不支持**。 |
| HarmonyOS 4.x 及以前 | 保留 Android APK 兼容能力的 64 位设备可尝试安装，须满足 Android 9 等效版本要求。 |
| HarmonyOS 5（NEXT）及以后 | **不支持原生安装**。此项目提供 Android APK。 |

从 [Releases](https://github.com/Xiaotian69/shancai-bujing/releases) 下载 APK，在 Android 上打开安装文件。首次启动时，阅读使用须知，勾选同意后进入首页。[华为应用安装说明](https://consumer.huawei.com/cn/support/content/zh-cn16061787/)

## 教程一 · 用两个路标生成环线

1. 打开首页的 **校区选点**。去南内环街校区选「北校 · 迎泽」，去坞城路校区选「南校 · 坞城」。换校区会清空 A、B 和上一条路线，列表会换成新校区的路标。
2. 选择 **A · 起点** 和 **B · 途经点**。可以从下拉列表选，也可以点地图上的路标。例如北校选「求真楼 → 迎泽体育场」，南校选「修德楼 → 北院体育场」。
3. 默认的 **绕操场一圈 + 两个路标** 会经过 A、B 和操场，最后回到 A。只想经过两个路标时，改为 **只走两点**。
4. 查看距离和经过顺序。点 **聚焦路线** 放大当前路段，点 **看全校区** 回到总览。橙色虚线指待核路段，紫色虚线指往返共用路段。
5. 点 **保存到路线库**，确认带校区名称的路线名。以后从首页的 **路线库** 查看所存路线。

## 教程二 · 手动绘制自己的路线

1. 从首页打开 **手动绘制**，先确认校区。点地图上方的 **找楼栋或路标**，选中地点即可放大附近道路。点 **看全校区** 可回到总览，已画的点会保留。
2. 沿计划行走的道路，按顺序在地图上点选。点一下就加一个路线点，无需查找或输入经纬度。点 **撤回一点** 可改最后一个落点，点 **清空** 可重画。
3. 至少画两点后即可保存。需要闭环时，点 **连回起点**，再保存到路线库。
4. 开发者在本地配置百度地图密钥后，可从同一入口使用原有的在线地图绘制。配置方法见[构建说明](docs/build-guide.md)。

## 教程三 · 按配速预览路线

1. 从首页打开 **路线模拟**，点 **选路线** 后直接从本地列表选择。
2. 默认 **配速** 为 `6:30 分/公里`，表示每公里 6 分 30 秒。分钟和秒可以分别改，也可切换到 **速度** 或 **步频**。
3. 点 **开始模拟** 后，地图标记会沿路线移动。点 **停止模拟** 暂停，点 **继续模拟** 接着走。

## 设置与作者

在 **我的 → 设置** 可查看项目主页、参考仓库和免责声明。在 **我的 → 联系作者** 点 QQ 可复制号码，点邮箱可打开邮件应用，点 AI 会员充值可打开网站。

- QQ：479913190
- 邮箱：[andyzhao722@gmail.com](mailto:andyzhao722@gmail.com)
- AI 会员充值：[xiaotianer.cc](https://xiaotianer.cc)

## 数据与开源

这是个人维护的开源项目。旗杆按升旗区域标注，楼栋和入口的核查状态随地图显示。现场以校方标识与通行安排为准。[校园路线数据](docs/campus-route-data.md)

项目沿用 [GPL-3.0-only](LICENSE)。基于 [Acooldog/fuckschoolrun](https://github.com/Acooldog/fuckschoolrun) 修改，其上游是 [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo)。地图数据及第三方 SDK 适用各自条款。
