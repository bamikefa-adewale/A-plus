import { useUserStore } from "@/store"
import LogoutUser from "./ui/LogoutUser"
import { useLocation, useNavigate } from "react-router"
import CustomBack from "./ui/custom-back"

interface HeaderProps {
  onOpenModal?: () => void
  onResetAccess?: () => void
}

const Header = ({ onOpenModal, onResetAccess }: HeaderProps) => {
  const { user } = useUserStore()
  const checkValidSubscription = user?.core1 && user?.core2 ? true : user?.full_core ? true : false

  const { pathname } = useLocation()
  const navigate = useNavigate()
  return (
    <div className="px-20">
      <div className="flex items-center justify-between py-4">
        <h2 className="text-xs text-slate-300 mb-5">
          Welcome back, <span className="text-primary">{user?.name}</span>
        </h2>
        {
          pathname === "/home" ? <LogoutUser /> : <CustomBack onGoBack={() => navigate("/home")} />
        }

      </div>

      <div className="header py-4">
        <h1 className="">
          A+ Certification Practice
        </h1>
        <p className="text-xl text-slate-300 mb-5">
          Master Hardware & Software with 500+ Real Exam Questions
        </p>

        {onOpenModal && onResetAccess && !checkValidSubscription ?
          <div className="flex justify-center gap-4 flex-wrap">
            <button
              className="bg-gradient-to-br from-success to-success-900 text-white border-none rounded-lg px-6 py-3 text-base font-semibold cursor-pointer transition-all duration-300 ease-in-out hover:shadow-lg hover:scale-105"
              onClick={onOpenModal}
            >
              🔓 Get Full Access - $49.99
            </button>
            <button
              className="bg-slate-600 text-white border-none px-5 py-3 rounded-lg cursor-pointer transition-all duration-300 hover:bg-slate-700"
              onClick={onResetAccess}
            >
              Demo: Reset Access
            </button>


          </div>
          : null}
      </div>
    </div>
  )
}

export default Header