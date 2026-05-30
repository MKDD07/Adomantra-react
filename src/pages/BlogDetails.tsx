import React, { useState } from 'react';
import { Header } from '@/components/Header/Header';
import { Footer } from '@/components/Footer/Footer';
import { Sidebar } from '@/components/Sidebar/Sidebar';

export const BlogDetails = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <Header onOpenSidebar={() => setSidebarOpen(true)} sidebarOpen={sidebarOpen} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {/* Blog Details page content will be added later */}
      <Footer />
    </>
  );
};
