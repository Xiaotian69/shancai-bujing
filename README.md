# 山财步径 · 原版界面版

以「牢大肘击校园跑」v1.2.0 为基础，沿用原版地图、绘制、路线库和模拟流程。界面使用山财步径的名称与配色，设置中可查看作者联系方式。

## 使用

1. 从首页进入「绘制路线」，搜索地点或在地图上逐点绘制，完成后保存。
2. 在「路线模拟」中选择本地路线，可按速度或步频在地图上查看移动进度。
3. 「版本发布」打开山财步径的 GitHub Releases。

在「我的」可以复制作者 QQ `479913190`、打开邮箱或访问 AI 会员充值网站。这里也有 CampusSign 入口和安装包交流群。

- [作者邮箱](mailto:andyzhao722@gmail.com) · [AI 会员充值](https://xiaotianer.cc)
- [CampusSign](https://github.com/Xiaotian69/CampusSign) · QQ 群 `1129941030`

## 系统支持

| 系统 | 安装方式 |
| --- | --- |
| Android | Android 8.1（API 27）及以上，提供 arm64-v8a APK。 |
| iOS / iPadOS | 暂无对应安装包。 |
| HarmonyOS 4.x 及以前 | 具备安卓 APK 兼容能力的 ARM64 设备可尝试安装。 |
| HarmonyOS 5（NEXT）及以后 | APK 无法原生安装。通过兼容容器的安装与运行取决于容器对该应用的支持。 |

[华为应用安装说明](https://consumer.huawei.com/cn/support/content/zh-cn16061787/)

## 构建

最低 Android 8.1（API 27），APK 架构为 ARM64。使用 JDK 17、Android SDK 36、Build Tools 36.1.0 和项目 Gradle Wrapper。

复制 `local.properties.example` 到同目录的 `local.properties`，配置 `sdk.dir`、`MAPS_API_KEY` 与 `MAPS_SAFE_CODE`。包名为 `com.shancai.bujing`。百度地图 Android AK 绑定包名和实际 APK 签名的 SHA-1。共享路线可在配置相应后端时使用。运行 `gradlew.bat :app:testDebugUnitTest :app:assembleRelease` 构建。

基于 [Acooldog/fuckschoolrun v1.2.0](https://github.com/Acooldog/fuckschoolrun/tree/v1.2.0)，原始上游为 [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo)。本项目沿用 GPL-3.0，详见 `LICENSE`。
