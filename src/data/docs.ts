// 文档导航结构配置
export interface DocItem {
  id: string;
  title: string;
  path: string;
  children?: DocItem[];
}

export const docNavigation: DocItem[] = [
  {
    id: 'intro',
    title: 'SDK 总览',
    path: '/docs/intro',
  },
  {
    id: 'android',
    title: 'Android SDK',
    path: '/docs/android',
    children: [
      {
        id: 'android-t507',
        title: 'T507',
        path: '/docs/android/t507',
        children: [
          { id: 'android-t507-build', title: '编译说明', path: '/docs/android/t507/build' },
          { id: 'android-t507-download', title: 'SDK下载链接', path: '/docs/android/t507/download' },
          { id: 'android-t507-notes', title: '注意事项', path: '/docs/android/t507/notes' },
        ],
      },
      {
        id: 'android-rk3588',
        title: 'RK3588',
        path: '/docs/android/rk3588',
        children: [
          { id: 'android-rk3588-build', title: '编译说明', path: '/docs/android/rk3588/build' },
          { id: 'android-rk3588-download', title: 'SDK下载链接', path: '/docs/android/rk3588/download' },
          { id: 'android-rk3588-notes', title: '注意事项', path: '/docs/android/rk3588/notes' },
        ],
      },
    ],
  },
  {
    id: 'linux',
    title: 'Linux SDK',
    path: '/docs/linux',
    children: [
      {
        id: 'linux-t507',
        title: 'T507',
        path: '/docs/linux/t507',
        children: [
          { id: 'linux-t507-build', title: '编译说明', path: '/docs/linux/t507/build' },
          { id: 'linux-t507-download', title: 'SDK下载链接', path: '/docs/linux/t507/download' },
          { id: 'linux-t507-notes', title: '注意事项', path: '/docs/linux/t507/notes' },
        ],
      },
      {
        id: 'linux-rk3588',
        title: 'RK3588',
        path: '/docs/linux/rk3588',
        children: [
          { id: 'linux-rk3588-build', title: '编译说明', path: '/docs/linux/rk3588/build' },
          { id: 'linux-rk3588-download', title: 'SDK下载链接', path: '/docs/linux/rk3588/download' },
          { id: 'linux-rk3588-notes', title: '注意事项', path: '/docs/linux/rk3588/notes' },
        ],
      },
    ],
  },
  {
    id: 'release-notes',
    title: 'Release Notes',
    path: '/docs/release-notes',
  },
];

// 文档内容类型
export interface DocContent {
  title: string;
  content: string;
}

// 文档内容映射
export const docContents: Record<string, DocContent> = {
  intro: {
    title: 'SDK 总览',
    content: `
欢迎使用我们的 SDK 文档中心。本文档提供了完整的 Android 和 Linux SDK 使用说明。

## 📱 Android SDK

支持的芯片平台：

### T507
- Android 12 系统
- 四核 ARM Cortex-A53
- 完整的开发工具链

[查看 T507 文档 →](/docs/android/t507/build)

### RK3588
- Android 12/13 系统  
- 八核 ARM 架构
- 强大的多媒体处理能力

[查看 RK3588 文档 →](/docs/android/rk3588/build)

## 🐧 Linux SDK

支持的芯片平台：

### T507
- Linux 5.4 内核
- Buildroot 支持
- 完整的驱动程序

[查看 T507 文档 →](/docs/linux/t507/build)

### RK3588
- Linux 5.10 内核
- Debian/Ubuntu 支持
- 丰富的外设驱动

[查看 RK3588 文档 →](/docs/linux/rk3588/build)

## 📥 快速链接

- [Android T507 SDK 下载](/docs/android/t507/download)
- [Linux T507 SDK 下载](/docs/linux/t507/download)
- [Release Notes](/docs/release-notes)
    `,
  },
  
  // ========== Android T507 ==========
  'android-t507-build': {
    title: 'T507 编译说明',
    content: `
# Android T507 SDK 编译说明

## 环境要求

- **操作系统**: Ubuntu 20.04 LTS / 22.04 LTS
- **内存**: 至少 16GB RAM（推荐 32GB）
- **磁盘空间**: 至少 200GB 可用空间
- **JDK**: OpenJDK 11

## 安装依赖

\`\`\`bash
sudo apt-get update
sudo apt-get install -y git-core gnupg flex bison build-essential \\
  zip curl zlib1g-dev gcc-multilib g++-multilib libc6-dev-i386 \\
  libncurses5 lib32ncurses5-dev x11proto-core-dev libx11-dev \\
  lib32z1-dev libgl1-mesa-dev libxml2-utils xsltproc unzip \\
  fontconfig python3 python3-pip
\`\`\`

## 下载源码

SDK 源码下载请访问 [SDK 下载链接](/docs/android/t507/download)。

\`\`\`bash
# 解压源码包
tar -xzf T507_Android12_SDK_v2.0.tar.gz
cd T507_Android12_SDK

# 初始化环境
source build/envsetup.sh
\`\`\`

## 选择编译目标

\`\`\`bash
# 列出所有可用的编译目标
lunch

# 选择 T507 开发板
lunch t507_evb-userdebug
\`\`\`

## 编译系统

### 完整编译

\`\`\`bash
# 使用所有 CPU 核心编译
make -j$(nproc)
\`\`\`

编译时间约 2-4 小时，取决于硬件配置。

### 单独编译模块

\`\`\`bash
# 编译 kernel
make bootimage -j$(nproc)

# 编译 system
make systemimage -j$(nproc)

# 编译 vendor
make vendorimage -j$(nproc)
\`\`\`

## 编译输出

编译完成后，镜像文件位于：

\`\`\`
out/target/product/t507_evb/
├── boot.img          # 启动镜像
├── system.img        # 系统镜像
├── vendor.img        # 厂商镜像
├── userdata.img      # 用户数据镜像
└── recovery.img      # 恢复镜像
\`\`\`

## 常见问题

### 编译内存不足

如果遇到内存不足，减少并行编译数：

\`\`\`bash
make -j4  # 只使用 4 个线程
\`\`\`

### 编译错误

清理编译缓存：

\`\`\`bash
make clean
make clobber  # 完全清理
\`\`\`

> **提示**  
> 编译前请确保查看 [注意事项](/docs/android/t507/notes)。

## 下一步

- [下载 SDK 完整包](/docs/android/t507/download)
- [查看注意事项](/docs/android/t507/notes)
    `,
  },
  
  'android-t507-download': {
    title: 'T507 SDK下载链接',
    content: `
# Android T507 SDK 下载

## 最新版本

### v2.0.0 (2024-02-01)

**Android 12 完整 SDK**

- **文件大小**: 25.6 GB
- **SHA256**: \`a1b2c3d4e5f6....\`

下载链接：
- [百度网盘](https://pan.baidu.com) 提取码: t507
- [Google Drive](https://drive.google.com)
- [OneDrive](https://onedrive.com)

### 工具链

**交叉编译工具**

- **文件**: gcc-linaro-7.5.0-aarch64.tar.xz
- **大小**: 215 MB
- [下载链接](https://releases.linaro.org)

## SDK 内容

\`\`\`
T507_Android12_SDK_v2.0/
├── android/              # Android 源码
├── kernel/               # Linux 内核源码
├── u-boot/              # Bootloader 源码
├── tools/               # 编译工具
├── docs/                # 文档
└── README.md
\`\`\`

## 历史版本

### v1.5.0 (2023-12-15)

- Android 12 初始版本
- [下载链接](#)

### v1.0.0 (2023-09-01)

- Android 11 版本
- [下载链接](#)

## 验证下载

下载完成后，验证文件完整性：

\`\`\`bash
# 计算 SHA256
sha256sum T507_Android12_SDK_v2.0.tar.gz

# 对比官方提供的校验值
\`\`\`

## 文档下载

### PDF 文档

- [T507 硬件手册 (PDF)](/pdf/t507-hardware-manual.pdf) - 15.2 MB
- [T507 开发指南 (PDF)](/pdf/t507-dev-guide.pdf) - 8.5 MB

### 在线文档

- [编译说明](/docs/android/t507/build)
- [注意事项](/docs/android/t507/notes)

## 技术支持

如有问题，请联系：
- 📧 Email: support@example.com
- 💬 技术论坛: https://forum.example.com
    `,
  },
  
  'android-t507-notes': {
    title: 'T507 注意事项',
    content: `
# Android T507 注意事项

## ⚠️ 重要提示

### 硬件要求

1. **开发主机配置**
   - 最低 16GB RAM（推荐 32GB）
   - 最低 200GB 磁盘空间（推荐 SSD）
   - Ubuntu 20.04 或 22.04 LTS

2. **开发板要求**
   - T507 EVB 开发板
   - 12V/2A 电源适配器
   - USB Type-C 数据线
   - TF 卡（最低 16GB，推荐 Class 10）

### 软件版本

> **警告**  
> 必须使用指定版本的工具链，否则可能导致编译失败！

- **JDK**: 仅支持 OpenJDK 11（不支持 JDK 8 或 JDK 17）
- **Python**: Python 3.8 或 3.9
- **Git**: 2.25 或更高版本

## 📋 编译注意事项

### 1. 磁盘空间

编译过程会产生大量临时文件：

- 源码解压：~60 GB
- 编译中间文件：~80 GB  
- 编译输出：~10 GB
- **总计需要**: 至少 200 GB

### 2. 网络配置

某些依赖包需要从国外服务器下载，建议：

\`\`\`bash
# 配置代理（如果需要）
export http_proxy=http://proxy.example.com:8080
export https_proxy=http://proxy.example.com:8080

# 或使用国内镜像
export REPO_URL='https://mirrors.tuna.tsinghua.edu.cn/git/git-repo'
\`\`\`

### 3. 编译时间

根据硬件配置不同：

| CPU | RAM | 磁盘 | 预计时间 |
|-----|-----|------|----------|
| 8核 | 16GB | HDD | 4-5小时 |
| 16核 | 32GB | SSD | 2-3小时 |
| 32核 | 64GB | NVMe | 1-2小时 |

### 4. 首次编译

> **提示**  
> 首次编译会下载大量依赖包，请保持网络畅通。

\`\`\`bash
# 建议先同步依赖
make clobber
repo sync -c -j8
\`\`\`

## 🔧 常见问题

### 编译失败

**问题**: \`make: *** [out/...] Error 1\`

**解决方案**:
1. 检查磁盘空间是否充足
2. 确认 JDK 版本是否正确
3. 尝试清理后重新编译：\`make clean\`

### 内存不足

**问题**: \`Out of memory\` 或系统卡死

**解决方案**:
\`\`\`bash
# 减少并行编译数
make -j4  # 根据实际内存调整

# 或禁用并行编译
make -j1
\`\`\`

### 权限问题

**问题**: \`Permission denied\`

**解决方案**:
\`\`\`bash
# 检查源码目录权限
ls -la

# 修改权限
chmod -R u+w android-sdk/
\`\`\`

## 🚀 烧录注意事项

### TF 卡要求

- **容量**: 最低 16GB
- **速度等级**: Class 10 或 UHS-I
- **格式**: 将被完全格式化

### 烧录步骤

\`\`\`bash
# 1. 找到 TF 卡设备
sudo fdisk -l

# 2. 烧录镜像（假设 TF 卡是 /dev/sdb）
sudo dd if=out/target/product/t507_evb/sdcard.img of=/dev/sdb bs=4M status=progress
sudo sync
\`\`\`

> **警告**  
> 确认 TF 卡设备路径，错误的设备会导致数据丢失！

### 串口调试

- **波特率**: 115200
- **数据位**: 8
- **停止位**: 1
- **校验位**: 无

\`\`\`bash
# 使用 minicom
sudo minicom -D /dev/ttyUSB0 -b 115200

# 或使用 screen
sudo screen /dev/ttyUSB0 115200
\`\`\`

## 📞 技术支持

遇到问题请按以下顺序排查：

1. ✅ 检查本文档的常见问题
2. ✅ 查看 [编译说明](/docs/android/t507/build)
3. ✅ 访问技术论坛
4. ✅ 联系技术支持

**不要做**:
- ❌ 使用错误的 JDK 版本
- ❌ 在 Windows 或 macOS 上编译
- ❌ 使用低于 16GB 的 RAM
- ❌ 随意修改内核配置
    `,
  },
  
  // ========== Android RK3588 ==========
  'android-rk3588-build': {
    title: 'RK3588 编译说明',
    content: `
# Android RK3588 SDK 编译说明

## 环境要求

- **操作系统**: Ubuntu 20.04 LTS / 22.04 LTS
- **内存**: 至少 32GB RAM（推荐 64GB）
- **磁盘空间**: 至少 300GB 可用空间
- **JDK**: OpenJDK 11

RK3588 是高性能八核处理器，编译资源要求更高。

## 编译步骤

\`\`\`bash
# 解压 SDK
tar -xzf RK3588_Android13_SDK_v3.0.tar.gz
cd RK3588_Android13_SDK

# 初始化环境
source build/envsetup.sh

# 选择目标
lunch rk3588_evb-userdebug

# 开始编译
./build.sh -UKAu
\`\`\`

## 编译选项

- \`-U\`: 编译 U-Boot
- \`-K\`: 编译 Kernel  
- \`-A\`: 编译 Android
- \`-u\`: 打包固件

详见 [编译说明文档](#)。
    `,
  },
  
  'android-rk3588-download': {
    title: 'RK3588 SDK下载链接',
    content: `
# Android RK3588 SDK 下载

## 最新版本

### v3.0.0 (2024-02-01)

**Android 13 完整 SDK**

- **文件大小**: 35.2 GB
- **SHA256**: \`b2c3d4e5f6g7....\`

下载链接：
- [百度网盘](https://pan.baidu.com) 提取码: rk88
- [Google Drive](https://drive.google.com)

## 固件下载

预编译固件（用于快速测试）：

- [RK3588_Android13_v3.0_update.img](https://downloads.example.com) - 2.5 GB

## 文档

- [RK3588 硬件手册 (PDF)](/pdf/rk3588-hardware.pdf)
- [RK3588 开发指南 (PDF)](/pdf/rk3588-dev-guide.pdf)
    `,
  },
  
  'android-rk3588-notes': {
    title: 'RK3588 注意事项',
    content: `
# Android RK3588 注意事项

## ⚠️ 重要提示

### 硬件差异

RK3588 相比 T507 具有：

- ✅ 更强的 CPU 性能（八核 vs 四核）
- ✅ 更好的 GPU（Mali-G610）
- ✅ 支持 8K 视频解码
- ⚠️ 更高的功耗和散热要求

### 编译要求

| 项目 | T507 | RK3588 |
|------|------|--------|
| 最低 RAM | 16GB | 32GB |
| 推荐 RAM | 32GB | 64GB |
| 磁盘空间 | 200GB | 300GB |
| 编译时间 | 2-4h | 3-6h |

## 📋 注意事项

### 1. 内存要求更高

RK3588 SDK 更大，建议：

\`\`\`bash
# 如果内存不足 32GB，配置 swap
sudo dd if=/dev/zero of=/swapfile bs=1G count=32
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
\`\`\`

### 2. 电源要求

- **开发板**: 需要 12V/3A 电源（T507 只需 2A）
- **散热**: 建议加装散热片或风扇

### 3. 烧录工具

RK3588 使用 Rockchip 专用烧录工具：

- Windows: RKDevTool
- Linux: upgrade_tool

\`\`\`bash
# Linux 烧录
sudo upgrade_tool uf update.img
\`\`\`

> **警告**  
> 不要使用 dd 命令烧录 RK3588 固件！

## 🔧 调试接口

- **串口**: UART2 (1500000 波特率)
- **ADB**: USB3.0 Type-C OTG

\`\`\`bash
# 高波特率串口
sudo minicom -D /dev/ttyUSB0 -b 1500000
\`\`\`

## 性能优化

RK3588 支持更多优化选项，详见技术手册。
    `,
  },
  
  // ========== Linux T507 ==========
  'linux-t507-build': {
    title: 'T507 编译说明',
    content: `
# Linux T507 SDK 编译说明

## 环境准备

\`\`\`bash
# 安装依赖
sudo apt-get install -y build-essential git libncurses-dev \\
  flex bison openssl libssl-dev dkms libelf-dev libudev-dev \\
  libpci-dev libiberty-dev autoconf device-tree-compiler
\`\`\`

## 编译 Kernel

\`\`\`bash
cd kernel
make t507_defconfig
make menuconfig  # 可选：配置内核
make -j$(nproc)
\`\`\`

## 编译 U-Boot

\`\`\`bash
cd u-boot
make t507_evb_defconfig
make -j$(nproc)
\`\`\`

## 构建根文件系统

使用 Buildroot：

\`\`\`bash
cd buildroot
make t507_defconfig
make -j$(nproc)
\`\`\`

## 打包固件

\`\`\`bash
./pack.sh
# 输出: out/linux_t507_sdcard.img
\`\`\`
    `,
  },
  
  'linux-t507-download': {
    title: 'T507 SDK下载链接',
    content: `
# Linux T507 SDK 下载

## 最新版本

### v2.0.0 (2024-02-01)

**Linux 5.4 完整 SDK**

- **文件大小**: 8.5 GB
- **内核版本**: 5.4.180
- **Buildroot**: 2023.02

下载链接：
- [百度网盘](https://pan.baidu.com) 提取码: lt07
- [GitHub Release](https://github.com/example/t507-linux/releases)

## 预编译镜像

快速测试用：

- [linux_t507_minimal.img](https://downloads.example.com) - 450 MB (最小系统)
- [linux_t507_full.img](https://downloads.example.com) - 1.2 GB (完整系统)

## 工具链

- [gcc-linaro-7.5.0-aarch64.tar.xz](https://releases.linaro.org) - 215 MB

## 文档

- [T507 Linux 移植指南 (PDF)](/pdf/t507-linux-porting.pdf)
- [设备树配置说明 (PDF)](/pdf/t507-device-tree.pdf)
    `,
  },
  
  'linux-t507-notes': {
    title: 'T507 注意事项',
    content: `
# Linux T507 注意事项

## 内核配置

> **重要**  
> 修改内核配置前请备份原始配置文件！

\`\`\`bash
# 备份配置
cp .config config.backup

# 恢复配置
cp config.backup .config
\`\`\`

## 设备树

T507 使用设备树描述硬件：

\`\`\`
arch/arm64/boot/dts/allwinner/
└── sun50i-t507-evb.dts
\`\`\`

修改设备树后需要重新编译内核。

## 驱动加载

\`\`\`bash
# 查看已加载模块
lsmod

# 手动加载驱动
modprobe driver_name

# 开机自动加载
echo "driver_name" >> /etc/modules
\`\`\`

## 调试

### 串口输出

- 波特率: 115200
- 设备节点: /dev/ttyS0

### 内核日志

\`\`\`bash
# 查看启动日志
dmesg

# 实时查看
dmesg -w

# 过滤特定模块
dmesg | grep driver
\`\`\`

## 常见问题

### 1. 编译失败

检查交叉编译工具链路径：

\`\`\`bash
export CROSS_COMPILE=aarch64-linux-gnu-
export ARCH=arm64
\`\`\`

### 2. 启动失败

检查 U-Boot 环境变量和设备树配置。

### 3. 驱动问题

确保内核配置中启用了相应驱动选项。
    `,
  },
  
  // ========== Linux RK3588 ==========
  'linux-rk3588-build': {
    title: 'RK3588 编译说明',
    content: `
# Linux RK3588 SDK 编译说明

RK3588 Linux SDK 编译流程。

## 一键编译

\`\`\`bash
./build.sh kernel
./build.sh uboot  
./build.sh rootfs
./build.sh
\`\`\`

## 独立编译内核

\`\`\`bash
cd kernel
make rockchip_linux_defconfig
make rk3588-evb.img -j$(nproc)
\`\`\`

详见完整编译文档。
    `,
  },
  
  'linux-rk3588-download': {
    title: 'RK3588 SDK下载链接',
    content: `
# Linux RK3588 SDK 下载

## 最新版本

### v3.0.0 (2024-02-01)

**Linux 5.10 完整 SDK**

- **文件大小**: 12.8 GB
- **内核版本**: 5.10.110

下载链接：
- [百度网盘](https://pan.baidu.com) 提取码: rk88
- [GitHub Release](https://github.com/example/rk3588-linux/releases)

## 固件镜像

- [rk3588_debian11.img](https://downloads.example.com) - 2.8 GB
- [rk3588_ubuntu22.img](https://downloads.example.com) - 3.2 GB
    `,
  },
  
  'linux-rk3588-notes': {
    title: 'RK3588 注意事项',
    content: `
# Linux RK3588 注意事项

## 特性支持

RK3588 Linux 支持：

- ✅ PCIe 3.0
- ✅ USB 3.0  
- ✅ HDMI 2.1 (8K@60Hz)
- ✅ MIPI CSI/DSI
- ✅ NPU 6 TOPS

## 编译注意

需要更多磁盘空间（推荐 150GB+）。

## 烧录

使用 rkdeveloptool：

\`\`\`bash
sudo rkdeveloptool db rk3588_loader.bin
sudo rkdeveloptool wl 0 rk3588_linux.img
sudo rkdeveloptool rd
\`\`\`

## 性能调优

RK3588 支持 CPU 调频，详见性能优化章节。
    `,
  },
  
  // Release Notes
  'release-notes': {
    title: 'Release Notes',
    content: `
# Release Notes

## v3.0.0 (2024-02-01)

### 🎉 新功能

**Android SDK**
- 新增 RK3588 Android 13 支持
- T507 升级到 Android 12
- 优化编译速度 30%

**Linux SDK**
- RK3588 支持 Linux 5.10 内核
- T507 更新驱动程序
- 新增设备树配置工具

### 🐛 Bug 修复

- 修复 T507 USB OTG 识别问题
- 修复 RK3588 HDMI 音频输出
- 优化内存管理

### 📚 文档更新

- 重组文档结构，按芯片型号分类
- 新增详细的注意事项章节
- 补充 PDF 技术手册

---

## v2.0.0 (2023-12-01)

### 🎉 新功能

- T507 Android 12 首次发布
- Linux 5.4 内核支持

### 🐛 Bug 修复

- 修复编译脚本错误
- 优化驱动稳定性
    `,
  },
};
