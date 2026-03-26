import { HiOutlineViewGrid, HiOutlineFolder, HiOutlineClipboardCheck, HiOutlineChartBar, HiOutlineClock, HiOutlineCube, HiOutlineUsers, HiOutlineTemplate, HiOutlineCog, HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import { HiPlus } from 'react-icons/hi'
import { BsLightningFill } from 'react-icons/bs'

const menuItems = [
  { name: 'Dashboard', icon: HiOutlineViewGrid, active: true },
  { name: 'Projects', icon: HiOutlineFolder },
  { name: 'Tasks', icon: HiOutlineClipboardCheck },
  { name: 'Dashboard', icon: HiOutlineChartBar },
  { name: 'Time log', icon: HiOutlineClock },
  { name: 'Resource mgnt', icon: HiOutlineCube },
  { name: 'Users', icon: HiOutlineUsers },
  { name: 'Project template', icon: HiOutlineTemplate },
  { name: 'Menu settings', icon: HiOutlineCog },
]

export default function Sidebar({ collapsed, onToggle }) {
  return (
    <aside className={`${collapsed ? 'w-[70px]' : 'w-[200px]'} min-h-screen bg-[#111111] rounded-r-[28px] flex flex-col pt-7 pb-6 px-5 shrink-0 relative transition-all duration-300`}>
      {/* Toggle button */}
      <button
        onClick={onToggle}
        className="absolute top-5 -right-[14px] w-7 h-7 bg-[#1a1a1a] border border-[#333] rounded-full flex items-center justify-center cursor-pointer z-10 hover:bg-[#2a2a2a] transition-colors"
      >
        {collapsed
          ? <HiChevronRight className="text-gray-400 text-[12px]" />
          : <HiChevronLeft className="text-gray-400 text-[12px]" />
        }
      </button>

      {/* Logo */}
      <div className="flex items-center gap-2.5 mb-8 overflow-hidden">
        <div className="w-9 h-9 border-2 border-[#f4845f] rounded-full flex items-center justify-center shrink-0">
          <span className="text-[#f4845f] text-[14px] font-bold">◎</span>
        </div>
        {!collapsed && <span className="text-[16px] font-bold text-white tracking-tight whitespace-nowrap">Promage</span>}
      </div>

      {/* Create new project */}
      <button className={`flex items-center ${collapsed ? 'justify-center' : 'gap-2.5'} bg-[#1e1e1e] border border-[#333] hover:border-[#f4845f]/40 text-white rounded-2xl ${collapsed ? 'px-0 py-3' : 'px-3.5 py-3'} mb-7 text-[12px] font-medium cursor-pointer transition-colors w-full`}>
        <span className="bg-[#f4845f] rounded-full w-7 h-7 flex items-center justify-center shrink-0">
          <HiPlus className="text-[14px] text-white" />
        </span>
        {!collapsed && <span className="text-left leading-tight text-gray-300">Create new<br />project</span>}
      </button>

      {/* Menu items */}
      <nav className="flex flex-col gap-1 flex-1">
        {menuItems.map((item, index) => {
          const Icon = item.icon
          return (
            <a
              key={index}
              href="#"
              title={collapsed ? item.name : undefined}
              className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'} ${collapsed ? 'px-0' : 'px-3.5'} py-2.5 rounded-xl text-[13px] font-medium transition-colors no-underline ${
                item.active
                  ? 'bg-[#1e1e1e] text-[#f4845f]'
                  : 'text-[#888] hover:text-white hover:bg-[#1a1a1a]'
              }`}
            >
              <Icon className={`text-[18px] shrink-0 ${item.active ? 'text-[#f4845f]' : ''}`} />
              {!collapsed && item.name}
            </a>
          )
        })}
      </nav>

      {/* Bottom icon */}
      <div className={`mt-4 ${collapsed ? 'flex justify-center' : ''}`}>
        <div className="w-10 h-10 bg-[#f4845f] rounded-full flex items-center justify-center cursor-pointer">
          <BsLightningFill className="text-white text-[16px]" />
        </div>
      </div>
    </aside>
  )
}
