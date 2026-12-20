# 构建校园步径地图通用版

这一版沿用上游 v1.2.0 的路线与地图实现。构建环境为 JDK 17、Android SDK 36、Build Tools 36.1.0 和 Gradle 8.13。最低系统为 Android 8.1，目标 SDK 为 32，APK 架构为 arm64-v8a。

在百度地图开放平台创建 Android SDK 应用。校园步径地图与山财步径正式包的包名为 `com.shancai.bujing`，签名证书 SHA-1 为 `0A:BB:2B:30:73:0E:6B:F7:10:55:E0:05:C1:FD:A1:C7:AF:76:BF:94`。

将 `local.properties.example` 复制为 `local.properties` 后填写自己的地图 AK。`MAPS_SAFE_CODE` 使用 APK 签名的 SHA-1 加分号和包名。若需要共享路线，请配置对应的 `SHARE_API_BASE_URL`。这些配置留在本地。

```powershell
.\gradlew.bat :app:testDebugUnitTest :app:assembleRelease
```

如果 Windows 上的构建工具无法处理中文项目路径，可从全英文路径的副本构建。将构建输出用对应的发行证书签名，并在 Android 上检查地图加载、地点搜索、路径绘制和模拟进度。
