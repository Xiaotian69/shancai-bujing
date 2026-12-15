<div align="center">

# 校园步径 · 乐跑通用版

**跑两公里，绕学校要跑几圈？**

按本校步道乐跑的要求填距离和配速。知道一圈多长，直接算。拿不准，就在校园地图上画一圈，预览跑满目标时会到哪个路口。

[**下载 Android 通用版**](https://github.com/Xiaotian69/shancai-bujing/releases/download/v1.2.0/CampusRun-v1.2.0-Universal.apk)　·　[**下载离线网页版**](https://github.com/Xiaotian69/shancai-bujing/releases/download/v1.2.0/CampusRun-v1.2.0-Universal.html)　·　[跟图练一遍](#跟图练一遍)　·　[English](README.en.md)

<img alt="计划页，两公里共五圈，十四分钟" width="30%" src="docs/universal/plan.png"> <img alt="沿操场附近的道路规划一圈" width="30%" src="docs/universal/route4.png"> <img alt="准备出发前核对点位" width="30%" src="docs/universal/check3.png">

</div>

## 这个工具能帮你做什么

学校的跑区、里程要求和打卡点各有不同。原来的「山财步径」围绕迎泽、坞城两个校区设计。**通用版可以自己建计划、用本校地图、改每圈距离。** 无需搜索校名，一部手机可以保存多个校区的计划。

| 你现在想知道 | 打开哪一页 | 能得到什么 |
| --- | --- | --- |
| 每圈要跑多久 | 计划 | 总用时、整圈数、剩余米数和分圈累计时间 |
| 沿宿舍楼和操场绕一圈多远 | 路线 | 用带比例尺的地图截图估算路线长度，闭合后可作为每圈距离 |
| 差半圈时应该跑到哪里 | 路线 → 预览全程 | 看预计终点，沿着画好的方向拖动进度条，查看每个位置的累计距离和用时 |
| 今天要经过哪几个点 | 跑前清单 | 记下本次点位，出发前逐个核对，安卓端提供打开步道乐跑的快捷入口 |

校园步径是独立的跑前规划工具。学校的要求由你从步道乐跑页面读出并填写。**跑步记录、实际打卡和成绩确认都在步道乐跑完成。** 本工具不接收乐跑账号，不读取其数据，也不向它传入路线、位置或成绩。

## 下载和安装

| 选择 | 怎么用 |
| --- | --- |
| [Android 通用版 APK](https://github.com/Xiaotian69/shancai-bujing/releases/download/v1.2.0/CampusRun-v1.2.0-Universal.apk) | 安卓 8.1 及以上，使用系统 WebView。下载文件名以 `-Universal.apk` 结尾的安装包，在手机文件管理中打开安装，桌面图标叫「校园步径」 |
| [单文件离线版 HTML](https://github.com/Xiaotian69/shancai-bujing/releases/download/v1.2.0/CampusRun-v1.2.0-Universal.html) | 下载后用现代浏览器打开，电脑也能试。需要支持 JavaScript 和本地文件访问，聊天软件的文件预览可能无法运行。请自行打开步道乐跑 |
| [所有文件及校验值](https://github.com/Xiaotian69/shancai-bujing/releases/tag/v1.2.0) | 展开 Assets 查看 APK、HTML 和 SHA256SUMS.txt。GitHub 自动附带的 Source code 是源码 |

用过安卓通用版 v1.1.0 的同学可以直接覆盖安装 v1.2.0，保留本机计划。先卸载会删除原来的数据。

两个版本都能离线规划。Android 版独立安装，原山财版可以继续保留，两边的本地计划各自保存。iPhone 和 iPad 暂无原生安装包，可以在电脑上打开离线版。

## 第一次使用

### 1. 先看本校规则

打开步道乐跑的校园跑页面，查看本校说明。确认你的目标距离、有效时段、跑区、配速要求和本次要经过的点位。不同学校的规定可能不同，下文数字仅供练习。可以参考[步道乐跑产品介绍](https://www.lptiyu.com/lptiyu_web_new/public/portal/product/lp_app.html)和[学生使用手册中的规则示例](https://www.wust.edu.cn/__local/D/2E/4B/8189CF569212B390D3E76EB2F68_14E16AC3_D5FCF.pdf#page=7)。

### 2. 已知一圈多长，直接算

在「计划」页填入这三个数。

| 输入框 | 示例 | 怎么理解 |
| --- | --- | --- |
| 目标距离 | 2 | 单位是公里。两千米填 2 |
| 每圈距离 | 400 | 单位是米。按你的实际路线填写 |
| 目标配速 | 7:00 | 每公里用 7 分钟。7 分 30 秒填 7:30 |

顶部随输入更新。这个例子要跑 **5 圈，每圈 2 分 48 秒，总用时 14 分钟**。展开「每圈什么时候到」，第二圈结束应当看到累计 5 分 36 秒。

<img src="docs/universal/table.png" width="290" alt="两公里的五圈累计时间表">

如果学校给了配速区间，展开「学校配速要求」。每公里用时越短，跑得越快。假设区间为 5:00 到 9:00，最快填 5:00，最慢填 9:00。区间可留空，软件不替你判定成绩。

### 3. 不知道每圈多长，就在路线上量

1. 准备校园的俯视地图截图，保留一段清楚的比例尺。尽量选平面地图，避开透视图。
2. 点「路线 → 导入地图截图」。选择本机 JPG、PNG 或 WebP 图片，单张不超过 12 MB。
3. 点比例尺的左、右端点。假设刻度写着 100 米，在「实际长度」填 100，点「确认比例尺」。没有刻度时可以用一段知道准确长度的直路。
4. 点一下起点，在每个路口和转弯处继续点。点「放大」和「再放大」可以放到 2 倍和 4 倍，拖动查看地图。点错用「撤销」。
5. 最后一段能沿直路回到起点时，点「回到起点」。如果中间有建筑物，先把转弯点补齐。点「打开路线」可以继续改。
6. 闭合后，橙色标记表示跑满目标距离时的预计终点。点「预览全程」时，蓝点按你点选路口的顺序移动。点「暂停」可停在某个位置，也可拖动进度条查看对应的累计米数和预计用时。
7. 往下滑，点「将闭合路线用作一圈」，返回计划页看圈数和剩余距离。只想估算一条单程路线时，可以不闭合。

#### 跟图练一遍

[打开练习地图并保存原图](docs/universal/practice-map.png)。这是示意图，适合第一次练习导入。使用内置示例图时比例尺已设好，可直接画线。

| 校准 | 画一圈 | 换算圈数 |
| --- | --- | --- |
| <img src="docs/universal/scale.png" width="255" alt="点击一百米刻度的两端"> | <img src="docs/universal/route4.png" width="255" alt="按四个路口闭合"> | <img src="docs/universal/recalc.png" width="255" alt="两公里约需一圈再跑五百米"> |
| 点图右下角刻度两端，输入 100 米 | 沿操场外围的四个白色路口画一圈 | 目标 2 公里，约需 1 圈再跑 500 米 |

#### 最后 500 米要跑到哪儿？

从图中操场左上方出发，依次点右上、右下、左下，再点「回到起点」。假设一圈是 1,500 米，目标是 2 公里，配速是 7:00。第一圈跑完正好回到起点，还要沿同一方向跑 500 米，预计终点在右侧靠近图书馆的那段路上。

<img src="docs/universal/playing.png" width="290" alt="全程预览中，蓝点沿路线移动，橙色标记是预计终点">

| 把进度条拖到 | 预计累计用时 | 应该在哪里 |
| --- | --- | --- |
| 500 米 | 03:30 | 第一次经过橙色标记，还没完成目标 |
| 1,500 米 | 10:30 | 第一圈结束，回到起点 |
| 2,000 米 | 14:00 | 第二次经过橙色标记，到达预计终点 |

进度条用几秒钟演示路线，旁边的时间按你的配速计算。路线预览只在这张图上移动标记。恰好跑整数圈时，预计终点和起点重合。

**为什么我的结果差几米？** 这张图按道路中线计算约为 1,492 米，手机手点示例为 1,500 米。端点位置、取点疏密和地图缩放都会影响结果。把比例尺放大后再点，弯道多加几个点。这里估的是平面折线路程。

### 4. 核对点位，回到步道乐跑

打开「跑前清单」，把乐跑本次分配的地点逐一添加，例如 A、B。勾选只代表你已经核对过这个名字。点「重置勾选」保留地点，点地点旁的 × 可以移除它。

安卓用户点「打开步道乐跑」，也可以从桌面打开。按乐跑提示在指定时段、跑区内实际跑步，结束后在乐跑里检查记录和成绩关联情况。**清单里勾完不会在乐跑打卡。**

## 换学校、换跑区和保存

- 点顶部「＋ 新建」，给计划起名，例如「东校区操场」。点击左上方当前计划名切换。每份计划独立保存路线、截图、配速和清单。
- 点「管理」可以改名或删除，最多保留 10 份。换图会替换当前的路线，想保留原图时先新建计划。
- 数据留在当前设备。安卓应用不申请网络、定位或后台运行权限。只通过系统选择器读取你主动选择的图片。
- 清除应用数据或卸载会移除计划。网页版本地存储取决于浏览器，换浏览器、改文件位置或使用隐私窗口可能无法恢复原记录。看到「暂未保存」时先保留所需信息。

## 常见问题

**怎么找不到我的学校？**　直接新建计划，按本校数据填写即可。用路线功能时选择自己的地图截图。

**为什么没看到「预览全程」？**　先检查计划页的目标距离与配速，再确认已经校准刻度、至少选了两个不同的点，并点了「回到起点」。每圈估算长度需在 10 到 20,000 米之间。局部放大时，点「预览全程」会自动切回整张图。

**步道乐跑打不开怎么办？**　请先从桌面确认本机的步道乐跑能正常启动。快捷入口仅尝试启动 Android 包 `com.lptiyu.tanke`。网页版需手动切换应用。

**测过哪些环境？**　已在 Android 16 模拟器上验证安装、导入、标尺校准、画线、圈数换算和点位清单。覆盖升级到 v1.2.0 后，路线和清单保留，全程预览可用。Android 15 模拟器安装步道乐跑 4.2.6 后，系统接受了启动请求，乐跑随后退出。尚未在实体手机验证。离线版在 Edge 测试了移动和桌面宽度。

**想继续用山财版？**　[山财步径 v1.0.4](https://github.com/Xiaotian69/shancai-bujing/releases/tag/v1.0.4) 保留迎泽、坞城校区入口，以及原有路线库。可查阅[原版使用教程](docs/user-guide.md)和[山财版构建说明](docs/build-guide.md)。

## 从源码构建

通用版在 [universal/](universal/)，不依赖百度地图密钥或共享路线后端。Android 使用 JDK 17、Android SDK 36、Build Tools 36.1.0 和仓库内的 Gradle Wrapper。设置 `ANDROID_HOME` 或在本地 `local.properties` 写好 `sdk.dir`。运行以下命令。

```powershell
.\gradlew.bat :universal:assembleDebug
.\gradlew.bat :universal:lintRelease :universal:assembleRelease
```

调试 APK 位于 `universal/build/outputs/apk/debug/`。自行构建的 release 包需要用自己的证书签名。macOS 或 Linux 使用 `bash ./gradlew` 运行同样的任务。

网页打包和计算测试只需 Node.js 20 或更新版本。

```sh
node --test universal/test/planner.test.cjs
node universal/pack.mjs
```

输出在 `universal/build/offline/`。网页源码位于 [universal/web](universal/web)，计算逻辑在 [planner.js](universal/web/planner.js)。原山财版在 [app/](app/)。

## 反馈与许可

有帮助的话，欢迎在项目右上角点一下 **Star**。提 [Issue](https://github.com/Xiaotian69/shancai-bujing/issues) 请写明设备、系统版本、安装包版本、具体步骤和预期结果，截图请先遮掉姓名、学号和私人位置。

原山财版基于 [Acooldog/fuckschoolrun v1.2.0](https://github.com/Acooldog/fuckschoolrun/tree/v1.2.0)，上游为 [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo)。本仓库沿用 [GPL-3.0](LICENSE)。

[作者主页](https://github.com/Xiaotian69) · [学习通签到项目 CampusSign](https://github.com/Xiaotian69/CampusSign) · [原山财版说明与联系信息](https://github.com/Xiaotian69/shancai-bujing/blob/v1.0.4/README.md)
