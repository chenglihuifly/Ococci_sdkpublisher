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

```bash
sudo rkdeveloptool db rk3588_loader.bin
sudo rkdeveloptool wl 0 rk3588_linux.img
sudo rkdeveloptool rd
```

## 性能调优

RK3588 支持 CPU 调频，详见性能优化章节。
