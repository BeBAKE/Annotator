import React, { useState } from 'react';
import { useRecoilValue } from 'recoil';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { PDFUpload } from '@/components/pdf/PDFUpload';
import { userState } from '@/store/auth';
import {
  FileText,
  Library,
  Eye,
  Upload,
  User,
  LogOut
} from 'lucide-react';

export const AppSidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = useRecoilValue(userState);
  const [showUpload, setShowUpload] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  const handleUploadSuccess = () => {
    setShowUpload(false);
    // Navigate to my library if not there already
    if (location.pathname !== '/dashboard') {
      navigate('/dashboard');
    }
  };

  const menuItems = [
    {
      title: "My Library",
      url: "/dashboard",
      icon: Library,
      isActive: location.pathname === '/dashboard',
    },
    {
      title: "PDF Reader",
      url: "/reader",
      icon: Eye,
      isActive: location.pathname.startsWith('/reader'),
    },
  ];

  return (
    <>
      <Sidebar
        collapsible="none"
        variant="sidebar"
        className="h-full min-h-svh p-4 bg-dark-primary text-white space-y-12 text-xl"
        style={{
          '--sidebar-accent': '#2b2b2b',
          '--sidebar-accent-foreground': '#ffffff'
        } as React.CSSProperties}
      >
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              {/* <SidebarMenuButton size="lg" asChild> */}
              <div className="flex items-center gap-2">
                <FileText className="h-6 w-6" />
                <span className="font-semibold">PDF Annotator</span>
              </div>
              {/* </SidebarMenuButton> */}
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>

        <SidebarContent className='space-y-10'>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu className='space-y-1'>
                {menuItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      className={`hover:!bg-dark-secondary-2 hover:!text-white data-[active=true]:!bg-dark-secondary-2 data-[active=true]:!text-white `}
                      asChild
                      isActive={item.isActive}
                      tooltip={item.title}
                    >
                      <button onClick={() => navigate(item.url)} className='space-x-2'>
                        <item.icon/>
                        <span className='text-md'>{item.title}</span>
                      </button>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    className="bg-blue-800 w-fit pe-6 h-10 hover:bg-blue-900 hover:!text-white active:bg-blue-900 rounded-xl"
                    asChild
                    tooltip="Upload New PDF"
                    onClick={() => setShowUpload(true)}
                  >
                    <button>
                      <Upload />
                      <span>Upload New PDF</span>
                    </button>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                className="hover:!bg-dark-secondary-2 hover:!text-white"
                asChild
                tooltip={user?.name || 'User'}
                size="lg"
              >
                <div className="flex items-center gap-2">
                  <User />
                  <span className="truncate">{user?.name || 'User'}</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                className="hover:!bg-dark-secondary-2 hover:!text-white"
                asChild
                tooltip="Logout"
                onClick={handleLogout}
              >
                <button>
                  <LogOut />
                  <span>Logout</span>
                </button>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>

      <PDFUpload
        open={showUpload}
        onOpenChange={setShowUpload}
        onUploadSuccess={handleUploadSuccess}
      />
    </>
  );
};
