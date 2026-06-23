import React, { useState } from 'react'
import { LayoutDashboard, Zap, BarChart3, Users, ShoppingBag, Package, CreditCard, MessageSquare, FileText, Settings, Calendar, ChevronDown } from 'lucide-react'

const menuItems = [
  {
    id: "dashboard",
    icon: LayoutDashboard,
    label: "Dashboard",
    active: true,
    badge: "New"
  },
  {
    id: "analytics",
    icon: BarChart3,
    label: "Analytics",
    subMenu: [
      { id: "overview", label: "Overview" },
      { id: "reports", label: "Reports" },
      { id: "insights", label: "Insights" },
    ],
  },
  {
    id: "users",
    icon: Users,
    label: "Users",
    count: "2.4k",
    subMenu: [
      { id: "all-users", label: "All Users" },
      { id: "roles", label: "Roles & Permissions" },
      { id: "activity", label: "User Activity" },
    ],
  },
  {
    id: "ecommerce",
    icon: ShoppingBag,
    label: "E-commerce",
    subMenu: [
      { id: "products", label: "Products" },
      { id: "orders", label: "Orders" },
      { id: "customers", label: "Customers" },
    ],
  },
  {
    id: "inventory",
    icon: Package,
    label: "Inventory",
    count: "847"
  },
  {
    id: "transactions",
    icon: CreditCard,
    label: "Transactions",
  },
  {
    id: "message",
    icon: MessageSquare,
    label: "Messages",
    badge: "12"
  },
  {
    id: "calendar",
    icon: Calendar,
    label: "Calendar",
  },
  {
    id: "reports",
    icon: FileText,
    label: "Reports",
  },
  {
    id: "settings",
    icon: Settings,
    label: "Settings",
  },
]

function Sidebar({ collapsed, currentPage, onPageChange }) {
  const [expandedItem, setExpandedItem] = useState(new Set([]))

  const toggle = (itemId) => {
    const newExpanded = new Set(expandedItem)
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId)
    } else {
      newExpanded.add(itemId)
    }
    setExpandedItem(newExpanded)
  }

  return (
    <div className={`${collapsed ? "w-20" : "w-72"} transition-all duration-300 ease-in-out 
      bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl 
      border-r border-slate-200/50 dark:border-slate-700/50 
      flex flex-col relative z-10 overflow-hidden`}>

      {/* Logo */}
      <div className="p-4 border-b border-slate-200/50 dark:border-slate-700/50">
        <div className={`flex items-center ${collapsed ? "justify-center" : "space-x-3"}`}>
          <div className="w-10 h-10 flex-shrink-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <Zap className='w-5 h-5 text-white' />
          </div>
          {/*  hide brand text when collapsed */}
          {!collapsed && (
            <div>
              <h1 className="text-xl font-bold text-slate-800 dark:text-white">Nexus</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Admin Panel</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className='flex-1 p-3 space-y-1 overflow-y-auto overflow-x-hidden'>
        {menuItems.map((item) => (
          <div key={item.id}>
            <button
              onClick={() => {
                if (item.subMenu) {
                  toggle(item.id)
                } else {
                  onPageChange?.(item.id)
                }
              }}
              className={`w-full flex items-center p-3 rounded-xl transition-all duration-200
                ${collapsed ? "justify-center" : "justify-between"}  
                ${currentPage === item.id || item.active
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/30"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50"
                }`}
            >
              <div className={`flex items-center ${collapsed ? "" : "space-x-3"}`}>
                {/*  icon always visible */}
                <item.icon className='w-5 h-5 flex-shrink-0' />

                {/*  text only when expanded */}
                {!collapsed && (
                  <div className='flex items-center gap-2'>
                    <span className='font-medium whitespace-nowrap'>{item.label}</span>
                    {item.badge && (
                      <span className='px-2 py-0.5 text-xs bg-red-500 text-white rounded-full'>
                        {item.badge}
                      </span>
                    )}
                    {item.count && (
                      <span className='px-2 py-0.5 text-xs bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full'>
                        {item.count}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/*  chevron only when expanded, rotates when submenu open */}
              {item.subMenu && !collapsed && (
                <ChevronDown className={`w-4 h-4 flex-shrink-0 transition-transform duration-200
                  ${expandedItem.has(item.id) ? "rotate-180" : ""}`}
                />
              )}
            </button>
            {/*  submenu hidden when collapsed or not expanded */}
            {item.subMenu && !collapsed && expandedItem.has(item.id) && (
              <div className="ml-8 mt-1 space-y-1">
                {item.subMenu.map((subitem) => (
                  <button
                    key={subitem.id}
                    onClick={() => onPageChange?.(subitem.id)}
                    className="w-full text-left px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg whitespace-nowrap"
                  >
                    {subitem.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
      {/* User Profile */}
      <div className='p-3 border-t border-slate-200/50 dark:border-slate-700/50'>
        <div className={`flex items-center p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50
          ${collapsed ? "justify-center" : "space-x-3"}`}>
          <img
            src="https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=648&h=648&dpr=2"
            alt="user"
            className="w-10 h-10 flex-shrink-0 rounded-full ring-2 ring-blue-500 object-cover"
          />
          {/*  hide name/role when collapsed */}
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-800 dark:text-white truncate">Alex Nepali</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Administrator</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Sidebar