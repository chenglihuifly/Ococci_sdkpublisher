import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, ChevronDown, ChevronRight, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { docNavigation, type DocItem } from '@/data/docs';
import { ChatBot } from '@/components/ChatBot';

interface DocLayoutProps {
  children: React.ReactNode;
}

export function DocLayout({ children }: DocLayoutProps) {
  const [isDark, setIsDark] = useState(false);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    android: true,
    linux: true,
    'android-t507': true,
    'android-rk3588': true,
    'linux-t507': true,
    'linux-rk3588': true,
  });

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className={`min-h-screen bg-background`}>
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="mr-2 lg:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px] p-0">
              <ScrollArea className="h-full py-6">
                <DocSidebar
                  items={docNavigation}
                  openSections={openSections}
                  toggleSection={toggleSection}
                />
              </ScrollArea>
            </SheetContent>
          </Sheet>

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

      <div className="container flex-1 items-start md:grid md:grid-cols-[240px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10 max-w-screen-2xl">
        {/* Sidebar */}
        <aside className="fixed top-14 z-30 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 overflow-y-auto border-r md:sticky md:block">
          <ScrollArea className="h-full py-6 pr-6 lg:py-8">
            <DocSidebar
              items={docNavigation}
              openSections={openSections}
              toggleSection={toggleSection}
            />
          </ScrollArea>
        </aside>

        {/* Main Content */}
        <main className="relative py-6 lg:py-8">{children}</main>
      </div>

      {/* AI 聊天机器人 */}
      <ChatBot />
    </div>
  );
}

interface DocSidebarProps {
  items: DocItem[];
  openSections: Record<string, boolean>;
  toggleSection: (id: string) => void;
}

function DocSidebar({ items, openSections, toggleSection }: DocSidebarProps) {
  const location = useLocation();

  const renderItem = (item: DocItem, level = 0) => {
    const isActive = location.pathname === item.path;
    const hasChildren = item.children && item.children.length > 0;
    const isOpen = openSections[item.id];

    return (
      <div key={item.id} className="mb-1">
        <div className="flex items-center">
          {hasChildren && (
            <button
              onClick={() => toggleSection(item.id)}
              className="mr-1 p-1 hover:bg-accent rounded"
            >
              {isOpen ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </button>
          )}
          <Link
            to={item.path}
            className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent ${
              isActive ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'
            } ${!hasChildren && level === 0 ? 'ml-6' : ''}`}
            style={{ paddingLeft: hasChildren ? '12px' : `${(level + 1) * 12 + 24}px` }}
          >
            {item.title}
          </Link>
        </div>
        {hasChildren && isOpen && (
          <div className="ml-4 mt-1 space-y-1">
            {item.children!.map((child) => renderItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return <div className="space-y-1">{items.map((item) => renderItem(item))}</div>;
}
