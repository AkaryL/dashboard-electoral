import { HiOutlineCurrencyDollar, HiOutlineBriefcase, HiOutlineClock, HiOutlineUserGroup } from 'react-icons/hi'
import { HiArrowTrendingUp, HiArrowTrendingDown } from 'react-icons/hi2'

const cards = [
  {
    title: 'Total revenue',
    value: '$53,00989',
    change: '12% increase from last month',
    changeType: 'up',
    iconBg: 'bg-[#fff3e6]',
    iconColor: 'text-[#f4845f]',
    Icon: HiOutlineCurrencyDollar,
  },
  {
    title: 'Projects',
    value: '95',
    sub: ' /100',
    change: '10% decrease from last month',
    changeType: 'down',
    iconBg: 'bg-[#ffe8e8]',
    iconColor: 'text-[#ef4444]',
    Icon: HiOutlineBriefcase,
  },
  {
    title: 'Time spent',
    value: '1022',
    sub: ' /1300 Hrs',
    change: '8% increase from last month',
    changeType: 'up',
    iconBg: 'bg-[#e6f7f2]',
    iconColor: 'text-[#2ec4b6]',
    Icon: HiOutlineClock,
  },
  {
    title: 'Resources',
    value: '101',
    sub: ' /120',
    change: '2% increase from last month',
    changeType: 'up',
    iconBg: 'bg-[#e6f9e6]',
    iconColor: 'text-[#34c759]',
    Icon: HiOutlineUserGroup,
  },
]

export default function OverviewCards() {
  return (
    <section className="mb-5">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-[20px] font-bold text-[#1a1a2e]">Overview</h2>
        <button className="text-[12px] text-gray-500 bg-white border border-[#e8e8e8] rounded-xl px-4 py-2 cursor-pointer font-medium shadow-sm">
          Last 30 days ▾
        </button>
      </div>
      <div className="grid grid-cols-4 gap-5">
        {cards.map((card, index) => {
          const Icon = card.Icon
          return (
            <div key={index} className="bg-white rounded-[20px] p-6 border border-[#f0ece4] shadow-sm">
              <div className={`w-11 h-11 ${card.iconBg} rounded-2xl flex items-center justify-center mb-4`}>
                <Icon className={`text-[22px] ${card.iconColor}`} />
              </div>
              <p className="text-[11px] text-gray-400 mb-1.5 font-medium uppercase tracking-wide">{card.title}</p>
              <div className="flex items-baseline mb-2.5">
                <span className="text-[28px] font-bold text-[#1a1a2e] leading-none">{card.value}</span>
                {card.sub && <span className="text-[14px] text-gray-400 font-medium">{card.sub}</span>}
              </div>
              <div className={`flex items-center gap-1 text-[11px] font-medium ${card.changeType === 'up' ? 'text-[#34c759]' : 'text-[#ef4444]'}`}>
                {card.changeType === 'up' ? <HiArrowTrendingUp className="text-[14px]" /> : <HiArrowTrendingDown className="text-[14px]" />}
                {card.change}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
