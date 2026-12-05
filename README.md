# SPlayerNext 任务栏歌词

在 Windows 主任务栏的空位看 Folia 正在播放的歌词。窗口、逐字高亮和长句滚动直接移植自 SPlayer-Next 1.2.1。

## 使用

- **看歌词**　有逐字时间的歌曲会随演唱高亮。双行模式优先显示译文，没有译文时显示下一句。全屏视频盖住任务栏或任务栏自动收起时，歌词也会隐藏，任务栏回来后恢复显示。
- **控制播放**　将鼠标移到歌词上，可以播放、暂停或切歌。双击歌词即可回到 Folia。
- **调整显示**　在「设置 → 模组」中展开本模组，可调整位置、宽度、字体、配色，也可以关闭封面或切换成单行。

## 安装

适用于 **Windows x64、Folia 0.8.0 及以上**。在「设置 → 模组」中开启社区模组，将发行版 ZIP 拖入模组面板，然后启用。安装包已包含原生模块，无需另装 SPlayer-Next。[下载发行版](https://github.com/k08255-lxm/splayer-taskbar-lyrics/releases/latest)

启用后暂时看不到歌词时，可以先检查主屏任务栏的空位。可用宽度低于 120 个逻辑像素时窗口会自动隐藏，腾出空间后会再次显示。

## 来源与许可

原版任务栏歌词由 imsyy 与 SPlayer-Next 贡献者开发，k08255-lxm 将其接入 Folia。发布包按 GNU AGPL v3 分发，第三方许可在 `licenses/` 中。[SPlayer-Next 对应版本](https://github.com/SPlayer-Dev/SPlayer-Next/tree/4f6dab8e760eed52d4f449e492d5aea8b85c2995)

包内 `upstream-source.zip` 收录了对应版本的 Vue 组件、歌词同步与滚动逻辑、窗口定位代码和 Rust 源码。`native/taskbar-lyric.node` 来自该版 Windows x64 安装包，SHA-256 为 `b2265ae78bf875628abccb20c3160fb7265499dc27a408c41920de2758926cfe`。
