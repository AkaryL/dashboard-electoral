import { HiChevronDown } from 'react-icons/hi'

export default function OverallProgress() {
  const stats = [
    { value: '95', label: 'Total projects', color: 'text-[#1a1a2e]' },
    { value: '26', label: 'Completed', color: 'text-[#34c759]' },
    { value: '35', label: 'Delayed', color: 'text-[#f4845f]' },
    { value: '35', label: 'On going', color: 'text-[#ef4444]' },
  ]

  return (
    <div className="bg-white rounded-[20px] p-6 border border-[#f0ece4] w-[300px] shrink-0 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-[16px] font-bold text-[#1a1a2e]">Overall Progress</h3>
        <button className="flex items-center gap-1 text-[11px] text-gray-500 bg-[#faf8f5] border border-[#e8e8e8] rounded-xl px-3 py-1.5 cursor-pointer font-medium">
          All <HiChevronDown className="text-[12px]" />
        </button>
      </div>

      {/* Gauge */}
      <div className="flex justify-center mb-5">
        <div className="relative w-[200px] h-[130px]">
          <svg viewBox="0 0 200 130" className="w-full h-full">
            {/* Background arc */}
            <path
              d="M 20 115 A 80 80 0 0 1 180 115"
              fill="none"
              stroke="#e8e4dc"
              strokeWidth="14"
              strokeLinecap="round"
            />
            {/* Green section */}
            <path
              d="M 20 115 A 80 80 0 0 1 55 42"
              fill="none"
              stroke="#34c759"
              strokeWidth="14"
              strokeLinecap="round"
            />
            {/* Yellow/Orange section */}
            <path
              d="M 62 38 A 80 80 0 0 1 100 35"
              fill="none"
              stroke="#f4a940"
              strokeWidth="14"
              strokeLinecap="round"
            />
            {/* Red section */}
            <path
              d="M 108 36 A 80 80 0 0 1 148 52"
              fill="none"
              stroke="#ef4444"
              strokeWidth="14"
              strokeLinecap="round"
            />

            {/* Scale numbers */}
            <text x="8" y="125" textAnchor="middle" className="fill-gray-400" style={{ fontSize: '9px' }}>0</text>
            <text x="30" y="55" textAnchor="middle" className="fill-gray-400" style={{ fontSize: '9px' }}>25</text>
            <text x="100" y="22" textAnchor="middle" className="fill-gray-400" style={{ fontSize: '9px' }}>50</text>
            <text x="170" y="55" textAnchor="middle" className="fill-gray-400" style={{ fontSize: '9px' }}>75</text>
            <text x="192" y="125" textAnchor="middle" className="fill-gray-400" style={{ fontSize: '9px' }}>100</text>

            {/* Tick marks */}
            {Array.from({ length: 21 }).map((_, i) => {
              const angle = Math.PI + (i / 20) * Math.PI
              const x1 = 100 + 68 * Math.cos(angle)
              const y1 = 115 + 68 * Math.sin(angle)
              const x2 = 100 + 72 * Math.cos(angle)
              const y2 = 115 + 72 * Math.sin(angle)
              return (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#c0bdb5" strokeWidth="1" />
              )
            })}

            {/* Needle */}
            <line
              x1="100"
              y1="115"
              x2={100 + 55 * Math.cos(Math.PI + 0.72 * Math.PI)}
              y2={115 + 55 * Math.sin(Math.PI + 0.72 * Math.PI)}
              stroke="#1a1a2e"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="100" cy="115" r="5" fill="#1a1a2e" />
            <circle cx="100" cy="115" r="2" fill="white" />
          </svg>

          {/* Center text */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-center">
            <span className="text-[28px] font-bold text-[#1a1a2e] leading-none block">72%</span>
            <span className="text-[10px] text-gray-400 font-medium">Completed</span>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="flex justify-between px-1 pt-2 border-t border-[#f0ece4]">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <p className={`text-[18px] font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-[9px] text-gray-400 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
