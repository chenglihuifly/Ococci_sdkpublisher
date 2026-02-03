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
      { 
        id: 'android-build', 
        title: '编译说明', 
        path: '/docs/android/build',
        children: [
          { id: 'android-build-gradle', title: 'Gradle 配置', path: '/docs/android/build/gradle' },
          { id: 'android-build-proguard', title: 'ProGuard 混淆', path: '/docs/android/build/proguard' },
          { id: 'android-build-signing', title: '签名配置', path: '/docs/android/build/signing' },
        ],
      },
      { 
        id: 'android-examples', 
        title: '示例说明', 
        path: '/docs/android/examples',
        children: [
          { id: 'android-examples-basic', title: '基础示例', path: '/docs/android/examples/basic' },
          { id: 'android-examples-advanced', title: '高级示例', path: '/docs/android/examples/advanced' },
        ],
      },
      { id: 'android-faq', title: 'FAQ', path: '/docs/android/faq' },
    ],
  },
  {
    id: 'linux',
    title: 'Linux SDK',
    path: '/docs/linux',
    children: [
      { id: 'linux-setup', title: '环境搭建', path: '/docs/linux/setup' },
      { 
        id: 'linux-build', 
        title: '编译说明', 
        path: '/docs/linux/build',
        children: [
          { id: 'linux-build-kernel', title: '内核模块编译', path: '/docs/linux/build/kernel' },
          { id: 'linux-build-userspace', title: '用户态编译', path: '/docs/linux/build/userspace' },
        ],
      },
      { 
        id: 'linux-drivers', 
        title: '驱动/模块说明', 
        path: '/docs/linux/drivers',
        children: [
          { id: 'linux-drivers-usb', title: 'USB 驱动', path: '/docs/linux/drivers/usb' },
          { id: 'linux-drivers-network', title: '网络驱动', path: '/docs/linux/drivers/network' },
          { id: 'linux-drivers-char', title: '字符设备驱动', path: '/docs/linux/drivers/char' },
        ],
      },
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
  // Android 三级文档
  'android-build-gradle': {
    title: 'Gradle 配置',
    content: `
# Gradle 配置

## 项目级 build.gradle

\`\`\`gradle
// 项目根目录的 build.gradle
buildscript {
    repositories {
        google()
        mavenCentral()
    }
    dependencies {
        classpath 'com.android.tools.build:gradle:8.0.0'
    }
}
\`\`\`

## 模块级 build.gradle

\`\`\`gradle
plugins {
    id 'com.android.application'
    id 'kotlin-android'
}

android {
    namespace 'com.example.myapp'
    compileSdk 33
    
    defaultConfig {
        applicationId "com.example.myapp"
        minSdk 26
        targetSdk 33
        versionCode 1
        versionName "1.0"
    }
    
    buildTypes {
        release {
            minifyEnabled true
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
        debug {
            debuggable true
        }
    }
    
    compileOptions {
        sourceCompatibility JavaVersion.VERSION_11
        targetCompatibility JavaVersion.VERSION_11
    }
}

dependencies {
    implementation 'com.example:sdk:2.0.0'
    implementation 'androidx.appcompat:appcompat:1.6.1'
    implementation 'com.google.android.material:material:1.9.0'
}
\`\`\`

## 配置说明

- **compileSdk**: 编译时使用的 SDK 版本
- **minSdk**: 最低支持的 Android 版本
- **targetSdk**: 目标 Android 版本
- **minifyEnabled**: 是否启用代码压缩

## 常见问题

### Gradle 同步失败

检查网络连接和代理设置：

\`\`\`properties
# gradle.properties
systemProp.http.proxyHost=127.0.0.1
systemProp.http.proxyPort=7890
\`\`\`
    `,
  },
  'android-build-proguard': {
    title: 'ProGuard 混淆',
    content: `
# ProGuard 混淆配置

## 基础配置

\`\`\`proguard
# proguard-rules.pro

# 保留 SDK 类
-keep class com.example.sdk.** { *; }

# 保留注解
-keepattributes *Annotation*

# 保留行号信息（便于调试）
-keepattributes SourceFile,LineNumberTable

# 保留反射使用的类
-keepclassmembers class * {
    @com.example.sdk.annotation.* <methods>;
}
\`\`\`

## SDK 特定规则

\`\`\`proguard
# 保留 SDK 核心类
-keep public class com.example.sdk.SDKManager {
    public *;
}

# 保留接口回调
-keep interface com.example.sdk.callback.** { *; }

# 保留枚举
-keepclassmembers enum * {
    public static **[] values();
    public static ** valueOf(java.lang.String);
}
\`\`\`

## 验证混淆

构建 Release 版本后，使用 mapping.txt 文件反混淆堆栈信息：

\`\`\`bash
# 位置
app/build/outputs/mapping/release/mapping.txt

# 使用 retrace 工具反混淆
./retrace.sh mapping.txt stacktrace.txt
\`\`\`

> **警告**  
> 妥善保存每个发布版本的 mapping.txt 文件！
    `,
  },
  'android-build-signing': {
    title: '签名配置',
    content: `
# 签名配置

## 生成密钥

\`\`\`bash
keytool -genkey -v -keystore my-release-key.jks \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias my-key-alias
\`\`\`

## Gradle 配置

\`\`\`gradle
android {
    signingConfigs {
        release {
            storeFile file("my-release-key.jks")
            storePassword "store_password"
            keyAlias "my-key-alias"
            keyPassword "key_password"
        }
    }
    
    buildTypes {
        release {
            signingConfig signingConfigs.release
        }
    }
}
\`\`\`

## 使用环境变量（推荐）

\`\`\`gradle
// 从环境变量读取签名信息
android {
    signingConfigs {
        release {
            storeFile file(System.getenv("KEYSTORE_FILE") ?: "my-release-key.jks")
            storePassword System.getenv("KEYSTORE_PASSWORD")
            keyAlias System.getenv("KEY_ALIAS")
            keyPassword System.getenv("KEY_PASSWORD")
        }
    }
}
\`\`\`

> **注意**  
> 不要将密钥文件和密码提交到版本控制系统！
    `,
  },
  'android-examples-basic': {
    title: '基础示例',
    content: `
# 基础示例

## 初始化 SDK

\`\`\`kotlin
class MyApplication : Application() {
    override fun onCreate() {
        super.onCreate()
        
        // 初始化 SDK
        SDKManager.init(
            context = this,
            apiKey = "your-api-key",
            debugMode = BuildConfig.DEBUG
        )
    }
}
\`\`\`

## 连接设备

\`\`\`kotlin
class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        
        // 连接设备
        SDKManager.connect(
            onSuccess = {
                Log.d("SDK", "连接成功")
                showToast("设备已连接")
            },
            onError = { error ->
                Log.e("SDK", "连接失败: $error")
                showToast("连接失败: $error")
            }
        )
    }
}
\`\`\`

## 发送数据

\`\`\`kotlin
fun sendData(data: ByteArray) {
    SDKManager.send(data) { result ->
        when (result) {
            is Result.Success -> {
                Log.d("SDK", "数据发送成功")
            }
            is Result.Error -> {
                Log.e("SDK", "发送失败: \${result.message}")
            }
        }
    }
}
\`\`\`
    `,
  },
  'android-examples-advanced': {
    title: '高级示例',
    content: `
# 高级示例

## 自定义配置

\`\`\`kotlin
val config = SDKConfig.Builder()
    .setApiKey("your-api-key")
    .setDebugMode(true)
    .setTimeout(30000)
    .setRetryCount(3)
    .setEncryptionEnabled(true)
    .build()

SDKManager.init(this, config)
\`\`\`

## 监听连接状态

\`\`\`kotlin
SDKManager.addConnectionListener(object : ConnectionListener {
    override fun onConnected() {
        Log.d("SDK", "已连接")
    }
    
    override fun onDisconnected() {
        Log.d("SDK", "已断开")
    }
    
    override fun onError(error: SDKError) {
        Log.e("SDK", "错误: $error")
    }
})
\`\`\`

## 批量数据传输

\`\`\`kotlin
val dataList = listOf(data1, data2, data3)

SDKManager.sendBatch(dataList) { results ->
    results.forEachIndexed { index, result ->
        when (result) {
            is Result.Success -> {
                Log.d("SDK", "数据 $index 发送成功")
            }
            is Result.Error -> {
                Log.e("SDK", "数据 $index 发送失败")
            }
        }
    }
}
\`\`\`

## 协程支持

\`\`\`kotlin
lifecycleScope.launch {
    try {
        val result = SDKManager.connectSuspend()
        Log.d("SDK", "连接成功: $result")
        
        val sendResult = SDKManager.sendSuspend(data)
        Log.d("SDK", "发送成功: $sendResult")
    } catch (e: SDKException) {
        Log.e("SDK", "操作失败", e)
    }
}
\`\`\`
    `,
  },
  // Linux 三级文档
  'linux-build-kernel': {
    title: '内核模块编译',
    content: `
# 内核模块编译

## 编译环境准备

\`\`\`bash
# 安装内核头文件
sudo apt install linux-headers-$(uname -r)

# 验证内核源码路径
ls /lib/modules/$(uname -r)/build
\`\`\`

## Makefile 配置

\`\`\`makefile
obj-m += sdk_core.o sdk_usb.o sdk_net.o

sdk_core-objs := core/main.o core/device.o core/protocol.o
sdk_usb-objs := usb/usb_driver.o usb/usb_ops.o
sdk_net-objs := net/net_driver.o net/net_ops.o

KDIR := /lib/modules/$(shell uname -r)/build
PWD := $(shell pwd)

all:
\tmake -C $(KDIR) M=$(PWD) modules

clean:
\tmake -C $(KDIR) M=$(PWD) clean

install:
\tmake -C $(KDIR) M=$(PWD) modules_install
\tdepmod -a
\`\`\`

## 编译命令

\`\`\`bash
# 编译所有模块
make

# 编译单个模块
make M=drivers/usb

# 清理编译文件
make clean

# 安装模块
sudo make install
\`\`\`

## 模块信息

\`\`\`bash
# 查看模块信息
modinfo sdk_core.ko

# 输出示例
filename:       /path/to/sdk_core.ko
license:        GPL
description:    SDK Core Driver
author:         Your Name
depends:        
vermagic:       5.15.0-91-generic SMP mod_unload modversions
\`\`\`
    `,
  },
  'linux-build-userspace': {
    title: '用户态编译',
    content: `
# 用户态编译

## CMake 配置

\`\`\`cmake
cmake_minimum_required(VERSION 3.10)
project(SDK_UserSpace C)

set(CMAKE_C_STANDARD 11)

# 库源文件
set(SDK_SOURCES
    src/sdk.c
    src/device.c
    src/protocol.c
    src/utils.c
)

# 编译共享库
add_library(sdk SHARED \${SDK_SOURCES})

# 编译静态库
add_library(sdk_static STATIC \${SDK_SOURCES})

# 安装配置
install(TARGETS sdk sdk_static
    LIBRARY DESTINATION lib
    ARCHIVE DESTINATION lib
)

install(DIRECTORY include/ DESTINATION include/sdk)
\`\`\`

## 编译步骤

\`\`\`bash
# 创建构建目录
mkdir build && cd build

# 配置
cmake ..

# 编译
make -j$(nproc)

# 安装
sudo make install

# 更新库缓存
sudo ldconfig
\`\`\`

## 示例程序编译

\`\`\`bash
# 编译示例
gcc -o example example.c -lsdk

# 指定库路径
gcc -o example example.c -L/usr/local/lib -lsdk -I/usr/local/include

# 运行
LD_LIBRARY_PATH=/usr/local/lib ./example
\`\`\`

## pkg-config 配置

创建 \`sdk.pc\` 文件：

\`\`\`
prefix=/usr/local
exec_prefix=\${prefix}
libdir=\${exec_prefix}/lib
includedir=\${prefix}/include

Name: SDK
Description: SDK Library
Version: 2.0.0
Libs: -L\${libdir} -lsdk
Cflags: -I\${includedir}
\`\`\`

使用：

\`\`\`bash
gcc -o app app.c $(pkg-config --cflags --libs sdk)
\`\`\`
    `,
  },
  'linux-drivers-usb': {
    title: 'USB 驱动',
    content: `
# USB 驱动

## 驱动架构

USB 驱动提供 USB 设备的支持，包括：

- 设备枚举和识别
- 数据传输（控制、批量、中断、同步）
- 电源管理
- 热插拔支持

## 加载驱动

\`\`\`bash
# 加载 USB 驱动
sudo insmod sdk_usb.ko

# 查看加载状态
lsmod | grep sdk_usb

# 查看设备节点
ls -l /dev/sdk_usb*
\`\`\`

## 驱动参数

\`\`\`bash
# 查看可用参数
modinfo sdk_usb.ko | grep parm

# 带参数加载
sudo insmod sdk_usb.ko debug=1 timeout=5000
\`\`\`

## USB 设备信息

\`\`\`bash
# 列出 USB 设备
lsusb

# 详细信息
lsusb -v -d 1234:5678

# 设备树
lsusb -t
\`\`\`

## 调试

\`\`\`bash
# 查看 USB 相关日志
dmesg | grep -i usb

# 实时监控
sudo tail -f /var/log/syslog | grep sdk_usb

# 启用 USB 调试
echo 'module usb_core +p' | sudo tee /sys/kernel/debug/dynamic_debug/control
\`\`\`
    `,
  },
  'linux-drivers-network': {
    title: '网络驱动',
    content: `
# 网络驱动

## 驱动功能

网络驱动提供网络通信功能：

- 以太网接口支持
- TCP/IP 协议栈集成
- 数据包收发
- 网络统计信息

## 加载驱动

\`\`\`bash
# 加载网络驱动
sudo insmod sdk_net.ko

# 查看网络接口
ip link show

# 激活接口
sudo ip link set sdk0 up
\`\`\`

## 配置网络

\`\`\`bash
# 配置 IP 地址
sudo ip addr add 192.168.1.100/24 dev sdk0

# 设置默认网关
sudo ip route add default via 192.168.1.1 dev sdk0

# 查看配置
ip addr show sdk0
\`\`\`

## 网络测试

\`\`\`bash
# Ping 测试
ping -I sdk0 192.168.1.1

# 查看统计信息
ip -s link show sdk0

# 抓包分析
sudo tcpdump -i sdk0 -w capture.pcap
\`\`\`

## 性能调优

\`\`\`bash
# 调整 MTU
sudo ip link set sdk0 mtu 9000

# 启用硬件校验和
sudo ethtool -K sdk0 rx on tx on

# 查看驱动信息
ethtool -i sdk0
\`\`\`
    `,
  },
  'linux-drivers-char': {
    title: '字符设备驱动',
    content: `
# 字符设备驱动

## 设备节点

字符设备驱动创建 \`/dev/sdk0\` 设备节点，用于用户态程序访问。

## 打开设备

\`\`\`c
#include <fcntl.h>
#include <unistd.h>

int fd = open("/dev/sdk0", O_RDWR);
if (fd < 0) {
    perror("open");
    return -1;
}
\`\`\`

## 读写操作

\`\`\`c
// 写入数据
char write_buf[128] = "Hello SDK";
ssize_t n = write(fd, write_buf, strlen(write_buf));

// 读取数据
char read_buf[128];
n = read(fd, read_buf, sizeof(read_buf));
\`\`\`

## ioctl 控制

\`\`\`c
#include <sys/ioctl.h>
#include "sdk_ioctl.h"

// 获取设备信息
struct sdk_info info;
ioctl(fd, SDK_GET_INFO, &info);

// 设置参数
struct sdk_config config = {
    .mode = SDK_MODE_FAST,
    .timeout = 1000,
};
ioctl(fd, SDK_SET_CONFIG, &config);
\`\`\`

## 关闭设备

\`\`\`c
close(fd);
\`\`\`

## 设备权限

\`\`\`bash
# 设置设备权限
sudo chmod 666 /dev/sdk0

# 或创建 udev 规则
# /etc/udev/rules.d/99-sdk.rules
KERNEL=="sdk[0-9]*", MODE="0666", GROUP="users"

# 重新加载 udev 规则
sudo udevadm control --reload-rules
sudo udevadm trigger
\`\`\`
    `,
  },
};
