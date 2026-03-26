import { HiOutlineSearch, HiOutlineBell, HiChevronDown } from 'react-icons/hi'

export default function Header() {
  return (
    <header className="flex items-center justify-between py-5 px-8">
      <h1 className="text-[26px] font-bold text-[#1a1a2e] tracking-tight">Dashboard</h1>

      <div className="flex items-center gap-5">
        {/* Search */}
        <div className="flex items-center bg-white rounded-2xl px-4 py-2.5 border border-[#e8e8e8] w-[240px] shadow-sm">
          <HiOutlineSearch className="text-gray-400 mr-2.5 text-[16px]" />
          <input
            type="text"
            placeholder="Search for anything..."
            className="bg-transparent outline-none text-[13px] text-gray-500 w-full placeholder-gray-400 font-normal"
          />
        </div>

        {/* Notification */}
        <button className="w-10 h-10 rounded-full bg-white border border-[#e8e8e8] flex items-center justify-center text-gray-500 cursor-pointer relative shadow-sm">
          <HiOutlineBell className="text-[18px]" />
          <span className="absolute top-1.5 right-2 w-2 h-2 bg-orange-500 rounded-full"></span>
        </button>

        {/* User */}
        <div className="flex items-center gap-2.5 cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#f0c27f] to-[#d4975a] flex items-center justify-center overflow-hidden shadow-sm">
            <span className="text-white font-bold text-[13px]">AM</span>
          </div>
          <div className="text-left">
            <p className="text-[13px] font-semibold text-[#1a1a2e] leading-tight">Alex melan</p>
            <p className="text-[11px] text-gray-400 leading-tight">Product manager</p>
          </div>
          <HiChevronDown className="text-gray-400 text-[14px] ml-0.5" />
        </div>
      </div>
    </header>
  )
}
