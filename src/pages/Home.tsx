import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Smartphone, Monitor, Download, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { ChatBot } from '@/components/ChatBot';

export default function Home() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center">
          <Link to="/" className="flex items-center space-x-2">
            <FileText className="h-6 w-6" />
            <span className="font-bold text-xl">SDK 文档</span>
          </Link>

          <div className="flex flex-1 items-center justify-end space-x-2">
            <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
              <Link to="/docs/intro" className="transition-colors hover:text-primary">
                文档
              </Link>
              <Link to="/docs/release-notes" className="transition-colors hover:text-primary">
                Release Notes
              </Link>
            </nav>
            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-24 md:py-32 max-w-screen-2xl">
        <div className="flex flex-col items-center text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              SDK 文档中心
            </h1>
            <p className="mx-auto max-w-[700px] text-lg text-muted-foreground sm:text-xl">
              专业的 Android 和 Linux SDK 开发文档
              <br />
              涵盖环境搭建、集成步骤、示例代码和常见问题
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/docs/android/t507/build">
              <Button size="lg" className="w-full sm:w-auto">
                <Smartphone className="mr-2 h-5 w-5" />
                Android SDK (T507)
              </Button>
            </Link>
            <Link to="/docs/linux/t507/build">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                <Monitor className="mr-2 h-5 w-5" />
                Linux SDK (T507)
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container pb-24 max-w-screen-2xl">
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <Smartphone className="h-12 w-12 mb-4 text-primary" />
              <CardTitle>Android SDK</CardTitle>
              <CardDescription>T507 / RK3588 芯片支持</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                完整的 Android 开发支持，涵盖 T507 和 RK3588 芯片平台的编译说明、SDK 下载和注意事项。
              </p>
              <Link to="/docs/android/t507/build">
                <Button variant="link" className="p-0">
                  查看文档 →
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Monitor className="h-12 w-12 mb-4 text-primary" />
              <CardTitle>Linux SDK</CardTitle>
              <CardDescription>T507 / RK3588 嵌入式系统</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                面向嵌入式开发，提供 T507 和 RK3588 芯片的内核编译、驱动支持和系统移植指南。
              </p>
              <Link to="/docs/linux/t507/build">
                <Button variant="link" className="p-0">
                  查看文档 →
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Download className="h-12 w-12 mb-4 text-primary" />
              <CardTitle>下载资源</CardTitle>
              <CardDescription>获取最新版本</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                下载最新版本的 SDK、示例代码和完整的 PDF 文档。
              </p>
              <Link to="/docs/intro">
                <Button variant="link" className="p-0">
                  获取 SDK →
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-16 md:flex-row max-w-screen-2xl">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} SDK Documentation. Built with React.
          </p>
          <div className="flex gap-4">
            <Link
              to="/docs/intro"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              文档
            </Link>
            <Link
              to="/docs/release-notes"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Release Notes
            </Link>
          </div>
        </div>
      </footer>

      {/* AI 聊天机器人 */}
      <ChatBot />
    </div>
  );
}
