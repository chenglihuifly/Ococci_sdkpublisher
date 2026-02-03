# Android RK3588 SDK 编译说明

## 环境要求

- **操作系统**: Ubuntu 20.04 LTS / 22.04 LTS
- **内存**: 至少 32GB RAM（推荐 64GB）
- **磁盘空间**: 至少 300GB 可用空间
- **JDK**: OpenJDK 11

RK3588 是高性能八核处理器，编译资源要求更高。

## 编译步骤

```bash
# 解压 SDK
tar -xzf RK3588_Android13_SDK_v3.0.tar.gz
cd RK3588_Android13_SDK

# 初始化环境
source build/envsetup.sh

# 选择目标
lunch rk3588_evb-userdebug

# 开始编译
./build.sh -UKAu
```

## 编译选项

- `-U`: 编译 U-Boot
- `-K`: 编译 Kernel  
- `-A`: 编译 Android
- `-u`: 打包固件

详见完整编译文档。
