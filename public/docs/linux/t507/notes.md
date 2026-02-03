# Linux T507 注意事项

## 内核配置

> **重要**  
> 修改内核配置前请备份原始配置文件！

```bash
# 备份配置
cp .config config.backup

# 恢复配置
cp config.backup .config
```

## 设备树

T507 使用设备树描述硬件：

```
arch/arm64/boot/dts/allwinner/
└── sun50i-t507-evb.dts
```

修改设备树后需要重新编译内核。

## 驱动加载

```bash
# 查看已加载模块
lsmod

# 手动加载驱动
modprobe driver_name

# 开机自动加载
echo "driver_name" >> /etc/modules
```

## 调试

### 串口输出

- 波特率: 115200
- 设备节点: /dev/ttyS0

### 内核日志

```bash
# 查看启动日志
dmesg

# 实时查看
dmesg -w

# 过滤特定模块
dmesg | grep driver
```

## 常见问题

### 1. 编译失败

检查交叉编译工具链路径：

```bash
export CROSS_COMPILE=aarch64-linux-gnu-
export ARCH=arm64
```

### 2. 启动失败

检查 U-Boot 环境变量和设备树配置。

### 3. 驱动问题

确保内核配置中启用了相应驱动选项。
