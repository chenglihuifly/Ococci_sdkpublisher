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

```bash
# 配置代理（如果需要）
export http_proxy=http://proxy.example.com:8080
export https_proxy=http://proxy.example.com:8080

# 或使用国内镜像
export REPO_URL='https://mirrors.tuna.tsinghua.edu.cn/git/git-repo'
```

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

```bash
# 建议先同步依赖
make clobber
repo sync -c -j8
```

## 🔧 常见问题

### 编译失败

**问题**: `make: *** [out/...] Error 1`

**解决方案**:
1. 检查磁盘空间是否充足
2. 确认 JDK 版本是否正确
3. 尝试清理后重新编译：`make clean`

### 内存不足

**问题**: `Out of memory` 或系统卡死

**解决方案**:
```bash
# 减少并行编译数
make -j4  # 根据实际内存调整

# 或禁用并行编译
make -j1
```

### 权限问题

**问题**: `Permission denied`

**解决方案**:
```bash
# 检查源码目录权限
ls -la

# 修改权限
chmod -R u+w android-sdk/
```

## 🚀 烧录注意事项

### TF 卡要求

- **容量**: 最低 16GB
- **速度等级**: Class 10 或 UHS-I
- **格式**: 将被完全格式化

### 烧录步骤

```bash
# 1. 找到 TF 卡设备
sudo fdisk -l

# 2. 烧录镜像（假设 TF 卡是 /dev/sdb）
sudo dd if=out/target/product/t507_evb/sdcard.img of=/dev/sdb bs=4M status=progress
sudo sync
```

> **警告**  
> 确认 TF 卡设备路径，错误的设备会导致数据丢失！

### 串口调试

- **波特率**: 115200
- **数据位**: 8
- **停止位**: 1
- **校验位**: 无

```bash
# 使用 minicom
sudo minicom -D /dev/ttyUSB0 -b 115200

# 或使用 screen
sudo screen /dev/ttyUSB0 115200
```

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
