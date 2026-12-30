# luci-theme-edge-dark

基于 [kiddin9/luci-theme-edge](https://github.com/kiddin9/luci-theme-edge) 深度定制的 **OpenWrt LuCI 深色主题（Edge Dark）**。

保留原版 Edge 主题清爽的布局、顶部彩虹细条、侧边栏彩色图标、蓝/暖双色调交替表格行及登录页背景切换效果，并将全局背景、表格、表单、下拉菜单、标签页、进度条、弹窗、日志终端及常见第三方插件（OpenClash / PassWall / AdGuardHome 等）完整适配为深色护眼配色。

## 效果预览

![Dashboard Preview](Screenshots/dark-dashboard.png)

![Login Preview](Screenshots/dark-login.png)

## 特性

- **全架构通用（`Architecture: all`）**：纯静态资源与模板，支持 ARMv8 / aarch64、x86_64、MIPS 等所有 OpenWrt 设备
- **全版本 LuCI 自动适配**：单包同时兼容 LuCI 18.06 / 19.07 / 21.02 / 22.03（Lua）以及 23.05 / 24.10（ucode）
- **独立主题共存**：安装后注册为 `EdgeDark`，不会覆盖原有浅色 `Edge` 主题，可随时自由切换
- **离线友好**：移除原版登录页失效的外链 Unsplash 自动拉取和背景音频依赖，无需 `curl` 即可干净安装
- **GitHub Actions 云编译**：每次提交自动使用 OpenWrt 官方 SDK 编译 `.ipk` 并发布至 [Releases](../../releases)

## 下载与安装

### 方法一：直接下载预编译 IPK（推荐）

1. 前往本仓库右侧的 **[Releases](../../releases)** 页面，下载最新的 `luci-theme-edge-dark_*_all.ipk`
2. 打开 OpenWrt 后台 -> **系统** -> **软件包** -> **上传软件包...**，选择下载的 `.ipk` 安装
3. 进入 **系统** -> **系统** -> **语言和界面** -> **主题**，选择 **`EdgeDark`**，点击 **保存并应用**
4. 按 `Ctrl + F5` 强制刷新浏览器即可

### 方法二：SSH 命令行安装

```sh
scp luci-theme-edge-dark_*_all.ipk root@192.168.1.1:/tmp/
ssh root@192.168.1.1 "opkg install /tmp/luci-theme-edge-dark_*_all.ipk --force-reinstall"
```

### 方法三：集成到 OpenWrt 源码编译

```sh
git clone https://github.com/whiteink-iso/luci-theme-edge-dark.git package/luci-theme-edge-dark
make menuconfig # LuCI -> Themes -> luci-theme-edge-dark
make package/luci-theme-edge-dark/compile V=s
```

## 卸载恢复

```sh
opkg remove luci-theme-edge-dark
```

卸载后会自动将默认主题切回 `Edge` 或 `Bootstrap`。

## 致谢

- [kiddin9/luci-theme-edge](https://github.com/kiddin9/luci-theme-edge)
- [jerrykuku/luci-theme-argon](https://github.com/jerrykuku/luci-theme-argon)
