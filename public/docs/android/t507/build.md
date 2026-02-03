# Android T507 SDK 编译说明

## 环境要求

- **操作系统**: Ubuntu 20.04 LTS / 22.04 LTS
- **内存**: 至少 16GB RAM（推荐 32GB）
- **磁盘空间**: 至少 200GB 可用空间
- **JDK**: OpenJDK 11

## 安装依赖

```bash
sudo apt-get update
sudo apt-get install -y git-core gnupg flex bison build-essential \
  zip curl zlib1g-dev gcc-multilib g++-multilib libc6-dev-i386 \
  libncurses5 lib32ncurses5-dev x11proto-core-dev libx11-dev \
  lib32z1-dev libgl1-mesa-dev libxml2-utils xsltproc unzip \
  fontconfig python3 python3-pip
```

## 下载源码

SDK 源码下载请访问 [SDK 下载链接](/docs/android/t507/download)。

```bash
# 解压源码包
tar -xzf T507_Android12_SDK_v2.0.tar.gz
cd T507_Android12_SDK

# 初始化环境
source build/envsetup.sh
```

## 选择编译目标

```bash
# 列出所有可用的编译目标
lunch

# 选择 T507 开发板
lunch t507_evb-userdebug
```

## 编译系统

### 完整编译

```bash
# 使用所有 CPU 核心编译
make -j$(nproc)
```

编译时间约 2-4 小时，取决于硬件配置。

### 单独编译模块

```bash
# 编译 kernel
make bootimage -j$(nproc)

# 编译 system
make systemimage -j$(nproc)

# 编译 vendor
make vendorimage -j$(nproc)
```

## 编译输出

编译完成后，镜像文件位于：

```
out/target/product/t507_evb/
├── boot.img          # 启动镜像
├── system.img        # 系统镜像
├── vendor.img        # 厂商镜像
├── userdata.img      # 用户数据镜像
└── recovery.img      # 恢复镜像
```

## 常见问题

### 编译内存不足

如果遇到内存不足，减少并行编译数：

```bash
make -j4  # 只使用 4 个线程
```

### 编译错误

清理编译缓存：

```bash
make clean
make clobber  # 完全清理
```

> **提示**  
> 编译前请确保查看 [注意事项](/docs/android/t507/notes)。

## 下一步

- [下载 SDK 完整包](/docs/android/t507/download)
- [查看注意事项](/docs/android/t507/notes)
