import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import OverviewCards from './components/OverviewCards'
import ProjectSummary from './components/ProjectSummary'
import OverallProgress from './components/OverallProgress'
import TodayTask from './components/TodayTask'
import ProjectsWorkload from './components/ProjectsWorkload'

export default function App() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="flex min-h-screen bg-[#f5efe6]">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <div className="flex-1 px-8 pb-8 overflow-y-auto">
          <OverviewCards />

          {/* Project summary + Overall Progress */}
          <div className="flex gap-5 mb-5">
            <ProjectSummary />
            <OverallProgress />
          </div>

          {/* Today task + Projects Workload */}
          <div className="flex gap-5">
            <TodayTask />
            <ProjectsWorkload />
          </div>
        </div>
      </div>
    </div>
  )
}
