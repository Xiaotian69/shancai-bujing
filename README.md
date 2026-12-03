# 山财步径

以「牢大肘击校园跑」v1.2.0 为基础，沿用原版地图、绘制、路线库和模拟流程。界面使用山财步径的名称与配色，在「我的」可查看作者联系方式。

## 快速上手

[下载 v1.0.4 安装包](https://github.com/Xiaotian69/shancai-bujing/releases/download/v1.0.4/ShancaiBujing-v1.0.4-arm64-v8a.apk) · [在线图文教程](docs/user-guide.md) · [下载教程 PDF](https://github.com/Xiaotian69/shancai-bujing/releases/download/v1.0.4/ShancaiBujing-v1.0.4-User-Guide-zh-CN.pdf)

1. 打开「路线 → 搜索校区」，从搜索结果中选「迎泽校区」或「坞城校区」。也可以点「手动绘制」直接进地图。
2. 放大地图，沿可通行的道路逐点绘制。比如从坞城校区旗杆旁出发，经过 5 号楼后回到起点。画好后点「保存路线」。
3. 打开「路线库」选择刚保存的路线，即可进入路线模拟。也可以从「路线模拟 → 选路线 → 本地路线」打开它。

在「我的」能找到「版本发布」、作者 QQ `479913190` 和安装包交流群 `1129941030`。[作者邮箱](mailto:andyzhao722@gmail.com) · [AI 会员充值](https://xiaotianer.cc) · [CampusSign](https://github.com/Xiaotian69/CampusSign)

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
