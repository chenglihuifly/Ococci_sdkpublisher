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

```bash
# 如果内存不足 32GB，配置 swap
sudo dd if=/dev/zero of=/swapfile bs=1G count=32
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
```

### 2. 电源要求

- **开发板**: 需要 12V/3A 电源（T507 只需 2A）
- **散热**: 建议加装散热片或风扇

### 3. 烧录工具

RK3588 使用 Rockchip 专用烧录工具：

- Windows: RKDevTool
- Linux: upgrade_tool

```bash
# Linux 烧录
sudo upgrade_tool uf update.img
```

> **警告**  
> 不要使用 dd 命令烧录 RK3588 固件！

## 🔧 调试接口

- **串口**: UART2 (1500000 波特率)
- **ADB**: USB3.0 Type-C OTG

```bash
# 高波特率串口
sudo minicom -D /dev/ttyUSB0 -b 1500000
```

## 性能优化

RK3588 支持更多优化选项，详见技术手册。
