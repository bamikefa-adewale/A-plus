import useCurrentUser from "@/hooks/useCurrentUser"
import { useNavigate } from "react-router"

const ExamSelector = () => {
  const { currentUser } = useCurrentUser()
  const navigate = useNavigate()
  const exams = [
    {
      id: 'core1',
      title: 'Core 1 - Hardware',
      description: 'Mobile devices, networking technology, hardware, virtualization and cloud computing, and network troubleshooting',
      domainCount: 50,
      isUnlocked: currentUser?.user?.core1 || currentUser.user?.full_core,
      price: 29.99
    },
    {
      id: 'core2',
      title: 'Core 2 - Software',
      description: 'Operating systems, security, software troubleshooting, and operational procedures',
      domainCount: 50,
      isUnlocked: currentUser?.user?.core2 || currentUser.user?.full_core,
      price: 29.99
    }
  ]

  return (
    <div className="flex justify-center gap-8 flex-wrap">
      {exams.map((exam) => (
        <div
          key={exam.id}
          className={`exam-card ${exam.isUnlocked ? 'unlocked' : ''}`}
          onClick={() => {
            if (exam.isUnlocked) {
              navigate(`/home/${exam.id}`)
            } else {
              navigate(`/home/checkout?plan=${exam.id}&price=${exam.price}`)
            }
          }}
        >
          <h3 className="text-2xl mb-4 text-primary-500">{exam.title}</h3>
          <p className="text-slate-300 mb-5 leading-relaxed">{exam.description}</p>
          <div className="text-4xl font-bold mb-4">{exam.domainCount}</div>
          <p className="text-slate-200 mb-5">Questions per Assessment</p>
          <div className={`px-3 py-2 rounded-lg font-semibold text-sm ${exam.isUnlocked
            ? 'bg-gradient-to-r from-success to-success-900'
            : 'bg-gradient-to-r from-red-500 to-red-600'
            }`}>
            {exam.isUnlocked ? '🔓 ACCESS GRANTED' : '🔒 PURCHASE REQUIRED'}
          </div>
        </div>
      ))}
    </div>
  )
}

export default ExamSelector
