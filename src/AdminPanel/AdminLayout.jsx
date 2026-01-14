import { Link } from "react-router-dom";
import { useState } from "react";
import {
  DashboardOutlined,
  UnorderedListOutlined,
  TagOutlined,
  StockOutlined,
  SafetyOutlined,
  FileOutlined,
  SettingOutlined,
  LogoutOutlined,
  MenuOutlined,
  SearchOutlined,
  DownOutlined,
} from "@ant-design/icons";

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex h-screen bg-gray-100">
        {/* Sidebar */}
        <aside
          className={`
            fixed top-0 left-0 z-50 w-64 bg-gray-800 text-white
            transform transition-transform duration-300 ease-in-out
            h-full overflow-y-auto
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
            lg:translate-x-0 lg:static lg:z-auto
          `}
        >
          <div className="flex flex-col h-full">
            {/* Logo & Title */}
            <div className="p-4 border-b border-gray-700">
              <div className="flex items-center space-x-3">
                <img
                  src="https://i.ibb.co.com/r2wpJbNj/6feb791d-94f1-481e-b09d-eae8643b03a1.png"
                  alt="Logo"
                  className="w-10 h-10"
                />
                <div>
                  <h2 className="text-xl font-semibold">Admin Panel</h2>
                  <p className="text-xs text-gray-400">Management Tools</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-6 space-y-1">
              <Link
                to="/dashboard"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition"
              >
                <DashboardOutlined />
                <span>Dashboard</span>
              </Link>

              {/* Product Dropdown */}
              <div>
                <button
                  onClick={() => setProductOpen(!productOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-gray-700 transition"
                >
                  <div className="flex items-center space-x-3">
                    <UnorderedListOutlined />
                    <span>Products</span>
                  </div>
                  <DownOutlined className={`text-xs transition-transform ${productOpen ? "rotate-180" : ""}`} />
                </button>

                {productOpen && (
                  <div className="ml-8 mt-2 space-y-1">
                    <Link
                      to="/productentry"
                      onClick={() => setSidebarOpen(false)}
                      className="block px-4 py-2 text-sm rounded hover:bg-gray-700 transition"
                    >
                      Product Entry
                    </Link>
                    <Link
                      to="/productlist"
                      onClick={() => setSidebarOpen(false)}
                      className="block px-4 py-2 text-sm rounded hover:bg-gray-700 transition"
                    >
                      Product List
                    </Link>
                  </div>
                )}
              </div>

              <Link to="/sales" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition">
                <TagOutlined />
                <span>Sales</span>
              </Link>

              <Link to="/analytics" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition">
                <StockOutlined />
                <span>Analytics</span>
              </Link>

              <Link to="/reports" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition">
                <FileOutlined />
                <span>Reports</span>
              </Link>

              {/* Configurations Section */}
              <div className="mt-8 pt-4 border-t border-gray-700">
                <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Configurations</p>
                <Link to="/privacy" className="flex items-center space-x-3 px-4 py-3 mt-2 rounded-lg hover:bg-gray-700 transition">
                  <SafetyOutlined />
                  <span>Privacy</span>
                </Link>
                <Link to="/settings" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition">
                  <SettingOutlined />
                  <span>Settings</span>
                </Link>
              </div>

              {/* Logout */}
              <div className="mt-auto pt-4 border-t border-gray-700">
                <Link to="/logout" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-red-900/50 transition">
                  <LogoutOutlined />
                  <span>Logout</span>
                </Link>
              </div>
            </nav>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Top Navbar */}
          <header className="bg-white shadow-sm border-b border-gray-200 px-4 py-3 flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-600 hover:text-gray-900"
            >
              <MenuOutlined className="text-2xl" />
            </button>

            <div className="flex-1 max-w-xl">
              <div className="relative">
                <SearchOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-50"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Add user avatar or notifications here if needed */}
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
            {children}
          </main>
        </div>
      </div>
    </>
  );
}