import { HiCheck, HiX, HiExclamation } from 'react-icons/hi'

const tabs = [
  { name: 'All', count: 16, active: false },
  { name: 'Important', count: null, active: true },
  { name: 'Notes', count: '06', active: false },
  { name: 'Links', count: 10, active: false },
]

const tasks = [
  {
    text: 'Create a user flow of social application design',
    status: 'Approved',
    statusColor: 'bg-[#e6f9e6] text-[#34c759]',
    iconType: 'check',
    iconBg: 'bg-[#34c759]',
  },
  {
    text: 'Create a user flow of social application design',
    status: 'In review',
    statusColor: 'bg-[#fff3e6] text-[#f4845f]',
    iconType: 'circle',
    iconBorder: 'border-[#f4845f]',
  },
  {
    text: 'Landing page design for Fintech project of singapore',
    status: 'In review',
    statusColor: 'bg-[#fff3e6] text-[#f4845f]',
    iconType: 'exclamation',
    iconBg: 'bg-[#ef4444]',
  },
  {
    text: 'Interactive prototype for app screens of deltamine project',
    status: 'On going',
    statusColor: 'bg-[#e6f0ff] text-[#3b82f6]',
    iconType: 'circle',
    iconBorder: 'border-gray-300',
  },
  {
    text: 'Interactive prototype for app screens of deltamine project',
    status: 'Approved',
    statusColor: 'bg-[#e6f9e6] text-[#34c759]',
    iconType: 'cross',
    iconBg: 'bg-[#ef4444]',
  },
]

function TaskIcon({ type, bg, border }) {
  if (type === 'check') {
    return (
      <div className={`w-5 h-5 rounded-full ${bg} flex items-center justify-center shrink-0`}>
        <HiCheck className="text-white text-[12px]" />
      </div>
    )
  }
  if (type === 'cross') {
    return (
      <div className={`w-5 h-5 rounded-full ${bg} flex items-center justify-center shrink-0`}>
        <HiX className="text-white text-[10px]" />
      </div>
    )
  }
  if (type === 'exclamation') {
    return (
      <div className={`w-5 h-5 rounded-full ${bg} flex items-center justify-center shrink-0`}>
        <HiExclamation className="text-white text-[12px]" />
      </div>
    )
  }
  return (
    <div className={`w-5 h-5 rounded-full border-2 ${border} shrink-0`}></div>
  )
}

export default function TodayTask() {
  return (
    <div className="bg-white rounded-[20px] p-6 border border-[#f0ece4] flex-1 shadow-sm">
      <h3 className="text-[16px] font-bold text-[#1a1a2e] mb-4">Today task</h3>

      {/* Tabs */}
      <div className="flex gap-5 border-b border-[#f0ece4] mb-5">
        {tabs.map((tab, index) => (
          <button
            key={index}
            className={`pb-3 text-[12px] font-semibold cursor-pointer flex items-center gap-1.5 border-b-2 transition-colors ${
              tab.active
                ? 'text-[#1a1a2e] border-[#1a1a2e]'
                : 'text-gray-400 border-transparent'
            }`}
          >
            {tab.name}
            {tab.count !== null && (
              <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-bold ${
                tab.active ? 'bg-[#1a1a2e] text-white' : 'bg-[#f0ece4] text-gray-500'
              }`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Task list */}
      <div className="flex flex-col gap-4">
        {tasks.map((task, index) => (
          <div key={index} className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <TaskIcon type={task.iconType} bg={task.iconBg} border={task.iconBorder} />
              <span className="text-[12px] text-[#3a3a4a] truncate">{task.text}</span>
            </div>
            <span className={`text-[10px] px-3 py-1 rounded-full font-semibold shrink-0 ${task.statusColor}`}>
              {task.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
