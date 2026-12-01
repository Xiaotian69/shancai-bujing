# 构建说明

## 环境

- JDK 17
- Android SDK Platform 36
- Android SDK Build Tools 36.1.0
- Gradle Wrapper 8.13
- 应用包名 com.shancai.bujing，最低 Android API 28，APK 架构 arm64-v8a

设置 ANDROID_HOME 指向 SDK，或用 local.properties 的 sdk.dir 指定路径。离线双校区地图功能采用应用内数据。

## 编译与测试

Windows 从项目根目录运行：

    .\gradlew.bat :app:testDebugUnitTest :app:assembleDebug

调试包位于 app/build/outputs/apk/debug/。在手机或模拟器上安装后，从首页测试校区切换、绕操场、手绘与路线保存。

## 发布签名

发布包使用自己的密钥签名。将 keystore/ShancaiBujing.jks 和对应的 KEYSTORE_STORE_PASSWORD、KEYSTORE_KEY_ALIAS、KEYSTORE_KEY_PASSWORD 配在本地私有文件或构建环境变量中。保管密钥以便后续版本可以覆盖安装。运行：

    .\gradlew.bat :app:assembleRelease

## 可选联网地图

如果使用上游的在线绘图，请在百度地图后台授权当前包名和 APK 签名 SHA-1，然后在 local.properties 中设置 MAPS_API_KEY 和 MAPS_SAFE_CODE。独立的离线手绘和校区选点可在没有密钥时直接使用。
