# Linux RK3588 SDK 编译说明

RK3588 Linux SDK 编译流程。

## 一键编译

```bash
./build.sh kernel
./build.sh uboot  
./build.sh rootfs
./build.sh
```

## 独立编译内核

```bash
cd kernel
make rockchip_linux_defconfig
make rk3588-evb.img -j$(nproc)
```

详见完整编译文档。
