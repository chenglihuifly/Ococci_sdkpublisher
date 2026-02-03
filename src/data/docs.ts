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
      { id: 'android-setup', title: '环境搭建', path: '/docs/android/setup' },
      { id: 'android-integration', title: 'SDK 集成', path: '/docs/android/integration' },
      { id: 'android-build', title: '编译说明', path: '/docs/android/build' },
      { id: 'android-examples', title: '示例说明', path: '/docs/android/examples' },
      { id: 'android-faq', title: 'FAQ', path: '/docs/android/faq' },
    ],
  },
  {
    id: 'linux',
    title: 'Linux SDK',
    path: '/docs/linux',
    children: [
      { id: 'linux-setup', title: '环境搭建', path: '/docs/linux/setup' },
      { id: 'linux-build', title: '编译说明', path: '/docs/linux/build' },
      { id: 'linux-drivers', title: '驱动/模块说明', path: '/docs/linux/drivers' },
      { id: 'linux-examples', title: '示例说明', path: '/docs/linux/examples' },
      { id: 'linux-faq', title: 'FAQ', path: '/docs/linux/faq' },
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

Android SDK 提供了完整的移动端开发支持，包括：

- ✅ 完整的 API 接口
- ✅ 丰富的示例代码
- ✅ 详细的集成指南

[开始使用 Android SDK →](/docs/android/setup)

## 🐧 Linux SDK

Linux SDK 面向嵌入式和服务端开发，提供：

- ✅ 内核驱动支持
- ✅ 用户态 API
- ✅ 性能优化指南

[开始使用 Linux SDK →](/docs/linux/setup)

## 📥 下载资源

最新版本: **v2.0.0**

- Android SDK 下载 (示例)
- Linux SDK 下载 (示例)

## 🆘 获取帮助

- 查看 [Android FAQ](/docs/android/faq)
- 查看 [Linux FAQ](/docs/linux/faq)
- 查看 [Release Notes](/docs/release-notes)
    `,
  },
  'android-setup': {
    title: '环境搭建',
    content: `
# Android 环境搭建

本文档介绍如何搭建 Android SDK 开发环境。

## 系统要求

- **操作系统**: Windows 10+, macOS 11+, Ubuntu 20.04+
- **Android Studio**: Arctic Fox 及以上版本
- **JDK**: JDK 11 或 JDK 17
- **Gradle**: 7.0+

## 安装步骤

### 1. 安装 Android Studio

访问 [Android Studio 官网](https://developer.android.com/studio) 下载并安装最新版本。

> **提示**  
> 推荐安装 Android Studio 而不是单独的 SDK Tools，这样可以获得完整的开发体验。

### 2. 配置 JDK

在 Android Studio 中配置 JDK：

\`\`\`bash
# 检查 JDK 版本
java -version

# 应该输出类似以下内容
openjdk version "11.0.12" 2021-07-20
\`\`\`

### 3. 安装 SDK Platform

打开 Android Studio，进入 **SDK Manager**：

1. Tools → SDK Manager
2. 选择 **SDK Platforms** 标签
3. 勾选 Android 12.0 (API Level 31) 及以上
4. 点击 **Apply** 安装

> **警告**  
> 确保安装了至少一个 SDK Platform，否则无法编译项目。

## 环境变量配置

### Windows

\`\`\`batch
setx ANDROID_HOME "C:\\Users\\YourName\\AppData\\Local\\Android\\Sdk"
setx PATH "%PATH%;%ANDROID_HOME%\\platform-tools"
\`\`\`

### macOS/Linux

编辑 \`~/.bashrc\` 或 \`~/.zshrc\`：

\`\`\`bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
\`\`\`

应用配置：

\`\`\`bash
source ~/.bashrc  # 或 source ~/.zshrc
\`\`\`

## 验证安装

运行以下命令验证环境配置：

\`\`\`bash
adb version
# 输出: Android Debug Bridge version 1.0.41
\`\`\`

> **成功**  
> 如果看到 ADB 版本信息，说明环境配置成功！

## 下一步

环境搭建完成后，请查看 [SDK 集成](/docs/android/integration) 文档。
    `,
  },
  'android-integration': {
    title: 'SDK 集成',
    content: `
# SDK 集成

本文档介绍如何在 Android 项目中集成 SDK。

## 添加依赖

在项目的 \`build.gradle\` 文件中添加依赖：

\`\`\`gradle
dependencies {
    implementation 'com.example:sdk:2.0.0'
    implementation 'androidx.appcompat:appcompat:1.6.1'
}
\`\`\`

## 初始化 SDK

在 \`Application\` 类中初始化：

\`\`\`java
public class MyApplication extends Application {
    @Override
    public void onCreate() {
        super.onCreate();
        
        // 初始化 SDK
        SDKManager.init(this, new SDKConfig.Builder()
            .setApiKey("your-api-key")
            .setDebugMode(BuildConfig.DEBUG)
            .build());
    }
}
\`\`\`

## 基本使用

\`\`\`kotlin
class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        
        // 使用 SDK
        SDKManager.getInstance().connect { result ->
            if (result.isSuccess) {
                Log.d("SDK", "连接成功")
            } else {
                Log.e("SDK", "连接失败: \${result.error}")
            }
        }
    }
}
\`\`\`

## 权限配置

在 \`AndroidManifest.xml\` 中添加必要权限：

\`\`\`xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
\`\`\`

> **注意**  
> Android 6.0+ 需要在运行时请求危险权限。

## 下一步

集成完成后，查看 [编译说明](/docs/android/build) 了解如何构建项目。
    `,
  },
  'android-build': {
    title: '编译说明',
    content: `
# 编译说明

## 构建配置

配置 \`build.gradle\`：

\`\`\`gradle
android {
    compileSdk 33
    
    defaultConfig {
        minSdk 26
        targetSdk 33
    }
    
    buildTypes {
        release {
            minifyEnabled true
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt')
        }
    }
}
\`\`\`

## 编译命令

\`\`\`bash
# Debug 构建
./gradlew assembleDebug

# Release 构建
./gradlew assembleRelease
\`\`\`

## 常见问题

查看 [FAQ](/docs/android/faq) 了解更多。
    `,
  },
  'android-examples': {
    title: '示例说明',
    content: `
# 示例说明

## 完整示例

访问 GitHub 查看完整的示例项目。

## 快速示例

\`\`\`kotlin
// 连接设备
SDKManager.connect()

// 发送数据
SDKManager.sendData(data)

// 断开连接
SDKManager.disconnect()
\`\`\`
    `,
  },
  'android-faq': {
    title: 'Android FAQ',
    content: `
# Android FAQ

## 常见问题

### Q: 如何更新 SDK 版本？

A: 在 \`build.gradle\` 中修改版本号即可。

### Q: 支持哪些 Android 版本？

A: 支持 Android 8.0 (API 26) 及以上版本。

### Q: 如何启用调试模式？

A: 在初始化时设置 \`setDebugMode(true)\`。
    `,
  },
  'linux-setup': {
    title: 'Linux 环境搭建',
    content: `
# Linux 环境搭建

本文档介绍如何搭建 Linux SDK 开发环境。

## 系统要求

- **操作系统**: Ubuntu 20.04 LTS / 22.04 LTS 或 CentOS 7/8
- **编译器**: GCC 9.0+ 或 Clang 10.0+
- **内核版本**: Linux Kernel 5.4+
- **内存**: 至少 4GB RAM
- **磁盘空间**: 至少 20GB 可用空间

## 安装依赖

### Ubuntu/Debian

\`\`\`bash
# 更新软件源
sudo apt update

# 安装编译工具链
sudo apt install -y build-essential gcc g++ make cmake

# 安装内核开发包
sudo apt install -y linux-headers-$(uname -r)

# 安装其他依赖
sudo apt install -y git pkg-config libssl-dev
\`\`\`

### CentOS/RHEL

\`\`\`bash
# 安装开发工具组
sudo yum groupinstall -y "Development Tools"

# 安装内核开发包
sudo yum install -y kernel-devel kernel-headers

# 安装其他依赖
sudo yum install -y git pkgconfig openssl-devel
\`\`\`

## 验证编译环境

检查编译器版本：

\`\`\`bash
gcc --version
# 输出: gcc (Ubuntu 9.4.0-1ubuntu1~20.04.1) 9.4.0

make --version
# 输出: GNU Make 4.2.1
\`\`\`

> **提示**  
> 如果 GCC 版本低于 9.0，建议升级到最新版本以获得更好的 C++17 支持。

## 内核模块编译测试

创建测试模块验证环境：

\`\`\`c
// hello.c
#include <linux/module.h>
#include <linux/kernel.h>
#include <linux/init.h>

static int __init hello_init(void) {
    printk(KERN_INFO "Hello, SDK!\\n");
    return 0;
}

static void __exit hello_exit(void) {
    printk(KERN_INFO "Goodbye, SDK!\\n");
}

module_init(hello_init);
module_exit(hello_exit);

MODULE_LICENSE("GPL");
MODULE_AUTHOR("Your Name");
MODULE_DESCRIPTION("Test Module");
\`\`\`

\`\`\`makefile
# Makefile
obj-m += hello.o

all:
\tmake -C /lib/modules/$(shell uname -r)/build M=$(PWD) modules

clean:
\tmake -C /lib/modules/$(shell uname -r)/build M=$(PWD) clean
\`\`\`

编译测试：

\`\`\`bash
make

# 应该生成 hello.ko 文件
ls -lh hello.ko
\`\`\`

> **警告**  
> 加载内核模块需要 root 权限，请确保有 sudo 访问权限。

## 下一步

环境搭建完成后，请查看 [编译说明](/docs/linux/build) 文档。
    `,
  },
  'linux-build': {
    title: 'Linux 编译说明',
    content: `
# 编译说明

## 编译 SDK

\`\`\`bash
cd linux-sdk
make
sudo make install
\`\`\`

## 加载内核模块

\`\`\`bash
sudo insmod sdk_driver.ko
\`\`\`

## 验证

\`\`\`bash
lsmod | grep sdk
dmesg | tail
\`\`\`
    `,
  },
  'linux-drivers': {
    title: '驱动/模块说明',
    content: `
# 驱动/模块说明

## 驱动架构

SDK 包含以下内核模块：

- \`sdk_core.ko\` - 核心驱动
- \`sdk_usb.ko\` - USB 支持
- \`sdk_net.ko\` - 网络支持

## 加载顺序

\`\`\`bash
sudo insmod sdk_core.ko
sudo insmod sdk_usb.ko
sudo insmod sdk_net.ko
\`\`\`

## 配置参数

\`\`\`bash
# 查看参数
modinfo sdk_core.ko

# 设置参数
sudo insmod sdk_core.ko debug=1
\`\`\`
    `,
  },
  'linux-examples': {
    title: 'Linux 示例说明',
    content: `
# 示例说明

## 用户态示例

\`\`\`c
#include <sdk/sdk.h>

int main() {
    sdk_init();
    
    // 使用 SDK
    sdk_device_t dev = sdk_open("/dev/sdk0");
    sdk_write(dev, data, len);
    sdk_close(dev);
    
    sdk_cleanup();
    return 0;
}
\`\`\`

## 编译示例

\`\`\`bash
gcc -o example example.c -lsdk
./example
\`\`\`
    `,
  },
  'linux-faq': {
    title: 'Linux FAQ',
    content: `
# Linux FAQ

## 常见问题

### Q: 如何卸载驱动？

A: 使用 \`sudo rmmod sdk_core\`

### Q: 支持哪些内核版本？

A: 支持 Linux Kernel 5.4+ 版本

### Q: 如何启用调试日志？

A: 加载模块时设置 \`debug=1\` 参数
    `,
  },
  'release-notes': {
    title: 'Release Notes',
    content: `
# Release Notes

## v2.0.0 (2024-01-15)

### 🎉 新功能

**Android SDK**
- 新增蓝牙 5.0 支持
- 优化网络请求性能
- 添加自动重连机制

**Linux SDK**
- 支持 Linux Kernel 6.x
- 新增实时数据处理模块
- 优化内存占用

### 🐛 Bug 修复

- 修复 Android SDK 在 Android 13 上的兼容性问题
- 修复 Linux SDK 驱动卸载时的内存泄漏
- 修复多线程并发访问导致的崩溃

### ⚠️ 破坏性变更

- Android SDK 最低支持版本提升至 Android 8.0 (API 26)
- Linux SDK 移除了已废弃的 \`legacy_api.h\` 接口

### 📦 依赖更新

- Android: AndroidX 升级至 1.5.0
- Linux: 需要 GCC 9.0 或更高版本

---

## v1.5.2 (2023-12-01)

### 🐛 Bug 修复

- 修复 Android SDK 权限请求问题
- 修复 Linux SDK 在某些发行版上的编译错误

---

## v1.5.0 (2023-11-01)

### 🎉 新功能

- Android SDK 添加深色模式支持
- Linux SDK 添加日志系统

### 📚 文档改进

- 新增快速开始指南
- 完善 FAQ 章节
    `,
  },
};
