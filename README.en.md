# CampusRun · Universal Edition

[中文使用教程](README.md) · [Android APK](https://github.com/Xiaotian69/shancai-bujing/releases/download/v1.2.0/CampusRun-v1.2.0-Universal.apk) · [Offline HTML](https://github.com/Xiaotian69/shancai-bujing/releases/download/v1.2.0/CampusRun-v1.2.0-Universal.html)

Plan a run for any campus using the distance, pace limits and checkpoints shown in your school's 步道乐跑 app. The interface is in Chinese. Calculations and images stay on the device.

1. Under **计划**, enter kilometres, metres per lap and minutes per kilometre. A 2 km run at 7:00/km on a 400 m track takes five laps of 2:48 each. Expand **每圈什么时候到** to see cumulative splits.
2. If you do not know the lap distance, open **路线**, import a top-down map screenshot and tap both ends of its scale. Enter the corresponding length in metres. Tap along the roads and close the loop. Tap **预览全程** to see the blue dot follow the path, or drag the slider to inspect elapsed time. The orange marker shows your estimated finish. On a 1,500 m loop, a 2 km target takes one full lap and another 500 m. Scroll down and tap **将闭合路线用作一圈** to apply this lap length to your plan.
3. Under **跑前清单**, list the checkpoints from your school. Open 步道乐跑 for recording your actual run and confirming credit. The Android shortcut launches the app without supplying any data. Opening the HTML file requires switching to the app yourself.

Android requires 8.1 or later and an up-to-date system WebView. Local storage in the offline HTML edition depends on your browser. Clearing data removes saved plans. Tested the planner in an Android 16 emulator. The Android 15 emulator accepted the launch request for 步道乐跑 4.2.6, but that app then exited. Physical phone compatibility has not been verified.

Build the independent [universal module](universal) with JDK 17, Android SDK 36 and Build Tools 36.1.0. Run `bash ./gradlew :universal:assembleDebug`. Run `node --test universal/test/planner.test.cjs` and `node universal/pack.mjs` to test and build the single-file browser edition.

The earlier [Shancai Edition v1.0.4](https://github.com/Xiaotian69/shancai-bujing/releases/tag/v1.0.4) remains available for Yingze and Wucheng. Its [app module](app) derives from [Acooldog/fuckschoolrun v1.2.0](https://github.com/Acooldog/fuckschoolrun/tree/v1.2.0) and [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo). See the [license](LICENSE).
