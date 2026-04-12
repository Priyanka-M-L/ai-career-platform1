import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';

export default function AppLayout() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <TopNavbar />
        <main className="flex-1 p-8 overflow-y-auto">
          {/* Outlet is where the nested routes will render their components */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
