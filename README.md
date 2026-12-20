# 校园步径地图 · 校园跑通用版

用百度地图找校区，沿操场或校园道路画出一条路线，保存到手机，下次从路线库直接打开。首页可以指定城市和学校，异地也能查校区。

**[下载 Android 通用版 v1.3.0（约 22 MB）](https://github.com/Xiaotian69/shancai-bujing/releases/download/v1.3.0/CampusMap-v1.3.0-arm64-v8a.apk)**　·　[发布说明与 SHA-256 校验](https://github.com/Xiaotian69/shancai-bujing/releases/tag/v1.3.0)　·　[English](README.en.md)

适用于 Android 8.1 及以上的 ARM64 设备。已安装 **山财步径 v1.0.4** 的用户可以直接覆盖更新，无需先卸载。安装后桌面图标变为青绿色，名字变为「校园步径地图」。

## 找到自己的校区

1. 打开「路线」，填写**校区所在城市**和**学校或校区名称**。例如查武汉大学，城市填「武汉」，学校填「武汉大学」。查山财坞城校区，城市填「太原」，学校填「山西财经大学坞城校区」。
2. 点「搜索校区」，按地址选中结果，地图会放大到该地点。搜不到时先缩短校名，检查分校是否位于另一座城市。更换城市请返回首页。
3. 放大地图，依次点起点、弯道和路口。要画一圈，最后再点回起点。点「保存路线」，用「东操场内圈」这样容易辨认的名字保存。
4. 在「路线库」管理已保存的路线。需要测试轨迹时，打开「路线模拟」选取本地路线。模拟功能可能影响其他应用读取的位置，请仅在授权测试环境中使用。

已经在操场附近？点「手动绘制」可跳过搜索。地图和地点检索需要联网，定位按钮需要系统定位权限。检索结果和地图覆盖范围以百度地图为准。

![选中武汉大学文理学部后，百度地图显示校园道路和操场](docs/images/v1.3.0/wuhan.png)

## 选择安装包

| 版本 | 适用场景 |
| --- | --- |
| **[百度地图通用版 v1.3.0](https://github.com/Xiaotian69/shancai-bujing/releases/tag/v1.3.0)** | Android 在线地图、跨校搜索、绘制路线、路线库和模拟 |
| [离线规划版 v1.2.0](https://github.com/Xiaotian69/shancai-bujing/releases/tag/v1.2.0) | 导入地图截图、估算圈数和配速，提供 Android 和单文件网页版。[图文教程](https://github.com/Xiaotian69/shancai-bujing/blob/v1.2.0/README.md) |
| [山财版 v1.0.4](https://github.com/Xiaotian69/shancai-bujing/releases/tag/v1.0.4) | 预设太原和山西财经大学。[旧版图文教程](docs/user-guide.md) |

百度地图版和离线规划版可以同时安装，两者数据独立。百度地图版与山财版使用同一个 Android 包名。

## 开发与反馈

[地图版源码](app/) · [构建与百度地图配置](docs/build-guide.md) · [离线版源码](universal/)

直接安装发布包无需申请地图密钥。自行编译时，请在[百度地图开放平台](https://lbsyun.baidu.com/docs/guide/android-guide/prepare)配置自己的包名和签名证书 SHA-1，勿提交密钥或签名文件。

[反馈问题](https://github.com/Xiaotian69/shancai-bujing/issues)时请附上版本、手机型号、Android 版本和复现步骤，截图请遮住个人位置和身份信息。也可以在「我的」查看作者联系方式。

地图版基于 [Acooldog/fuckschoolrun v1.2.0](https://github.com/Acooldog/fuckschoolrun/tree/v1.2.0)，上游为 [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo)。本项目采用 [GPL-3.0](LICENSE)。
