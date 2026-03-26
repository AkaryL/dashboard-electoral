import { HiChevronDown } from 'react-icons/hi'

const people = [
  { name: 'Sam', bars: [{ value: 7, color: 'bg-[#f4845f]' }] },
  { name: 'Meldy', bars: [{ value: 8, color: 'bg-[#f4845f]' }] },
  { name: 'Ken', bars: [{ value: 2, color: 'bg-[#d4d0c8]' }] },
  { name: 'Dmitry', bars: [{ value: 2, color: 'bg-[#d4d0c8]' }, { value: 10, color: 'bg-[#f4845f]' }] },
  { name: 'Vego', bars: [{ value: 8, color: 'bg-[#f4845f]' }] },
  { name: 'Kadin', bars: [{ value: 2, color: 'bg-[#d4d0c8]' }] },
  { name: 'Melm', bars: [{ value: 4, color: 'bg-[#f4a940]' }] },
]

export default function ProjectsWorkload() {
  return (
    <div className="bg-white rounded-[20px] p-6 border border-[#f0ece4] w-[300px] shrink-0 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[16px] font-bold text-[#1a1a2e]">Projects Workload</h3>
        <button className="flex items-center gap-1 text-[11px] text-gray-500 bg-[#faf8f5] border border-[#e8e8e8] rounded-xl px-3 py-1.5 cursor-pointer font-medium">
          Last 3 months <HiChevronDown className="text-[12px]" />
        </button>
      </div>

      <div className="flex items-end justify-between gap-2 h-[160px] mb-2">
        {people.map((person, pIndex) => (
          <div key={pIndex} className="flex flex-col items-center flex-1">
            <div className="flex flex-col-reverse gap-1 items-center w-full">
              {person.bars.map((bar, bIndex) => (
                <div key={bIndex} className="relative flex justify-center w-full">
                  <div
                    className={`w-[28px] rounded-lg ${bar.color} flex items-center justify-center`}
                    style={{ height: `${bar.value * 13}px` }}
                  >
                    <span className="text-[9px] font-bold text-white">
                      {bar.value < 10 ? `0${bar.value}` : bar.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <span className="text-[9px] text-gray-400 mt-2 font-medium">{person.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
