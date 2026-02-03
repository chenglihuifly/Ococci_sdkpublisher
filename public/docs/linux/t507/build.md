# Linux T507 SDK 编译说明

## 环境准备

```bash
# 安装依赖
sudo apt-get install -y build-essential git libncurses-dev \
  flex bison openssl libssl-dev dkms libelf-dev libudev-dev \
  libpci-dev libiberty-dev autoconf device-tree-compiler
```

## 编译 Kernel

```bash
cd kernel
make t507_defconfig
make menuconfig  # 可选：配置内核
make -j$(nproc)
```

## 编译 U-Boot

```bash
cd u-boot
make t507_evb_defconfig
make -j$(nproc)
```

## 构建根文件系统

使用 Buildroot：

```bash
cd buildroot
make t507_defconfig
make -j$(nproc)
```

## 打包固件

```bash
./pack.sh
# 输出: out/linux_t507_sdcard.img
```
