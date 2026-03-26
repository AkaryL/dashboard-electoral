import { HiChevronDown } from 'react-icons/hi'

const projects = [
  {
    name: 'Nelsa web developement',
    manager: 'Om prakash sao',
    dueDate: 'May 25, 2023',
    status: 'Completed',
    statusColor: 'bg-[#e6f9e6] text-[#34c759]',
    progress: 100,
    progressStroke: '#34c759',
  },
  {
    name: 'Datascale AI app',
    manager: 'Neilsan mando',
    dueDate: 'Jun 20, 2023',
    status: 'Delayed',
    statusColor: 'bg-[#fff3e6] text-[#f4845f]',
    progress: 35,
    progressStroke: '#f4845f',
  },
  {
    name: 'Media channel branding',
    manager: 'Tiruvely priya',
    dueDate: 'July 13, 2023',
    status: 'At risk',
    statusColor: 'bg-[#ffe8e8] text-[#ef4444]',
    progress: 68,
    progressStroke: '#ef4444',
  },
  {
    name: 'Corlax iOS app develpoement',
    manager: 'Matte hannery',
    dueDate: 'Dec 20, 2023',
    status: 'Completed',
    statusColor: 'bg-[#e6f9e6] text-[#34c759]',
    progress: 100,
    progressStroke: '#34c759',
  },
  {
    name: 'Website builder development',
    manager: 'Sukumar rao',
    dueDate: 'Mar 15, 2024',
    status: 'On going',
    statusColor: 'bg-[#e6f0ff] text-[#3b82f6]',
    progress: 50,
    progressStroke: '#3b82f6',
  },
]

function ProgressCircle({ progress, stroke }) {
  const radius = 15
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (progress / 100) * circumference

  return (
    <div className="relative w-10 h-10 flex items-center justify-center">
      <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
        <circle cx="18" cy="18" r={radius} fill="none" stroke="#f0ece4" strokeWidth="2.5" />
        <circle
          cx="18"
          cy="18"
          r={radius}
          fill="none"
          stroke={stroke}
          strokeWidth="2.5"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute text-[9px] font-bold text-[#1a1a2e]">{progress}%</span>
    </div>
  )
}

export default function ProjectSummary() {
  return (
    <div className="bg-white rounded-[20px] p-6 border border-[#f0ece4] flex-1 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-[16px] font-bold text-[#1a1a2e]">Project summary</h3>
        <div className="flex gap-2">
          {['Project', 'Project manager', 'Status'].map((label) => (
            <button key={label} className="flex items-center gap-1 text-[11px] text-gray-500 bg-[#faf8f5] border border-[#e8e8e8] rounded-xl px-3 py-1.5 cursor-pointer font-medium">
              {label} <HiChevronDown className="text-[12px]" />
            </button>
          ))}
        </div>
      </div>

      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-[#f0ece4]">
            <th className="pb-3 text-[11px] text-gray-400 font-semibold">Name</th>
            <th className="pb-3 text-[11px] text-gray-400 font-semibold">Project manager</th>
            <th className="pb-3 text-[11px] text-gray-400 font-semibold">Due date</th>
            <th className="pb-3 text-[11px] text-gray-400 font-semibold">Status</th>
            <th className="pb-3 text-[11px] text-gray-400 font-semibold">Progress</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project, index) => (
            <tr key={index} className="border-b border-[#f8f6f3] last:border-0">
              <td className="py-3.5 text-[12px] text-[#1a1a2e] font-medium">{project.name}</td>
              <td className="py-3.5 text-[12px] text-gray-400">{project.manager}</td>
              <td className="py-3.5 text-[12px] text-gray-400">{project.dueDate}</td>
              <td className="py-3.5">
                <span className={`text-[10px] px-3 py-1 rounded-full font-semibold ${project.statusColor}`}>
                  {project.status}
                </span>
              </td>
              <td className="py-3.5">
                <ProgressCircle progress={project.progress} stroke={project.progressStroke} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
