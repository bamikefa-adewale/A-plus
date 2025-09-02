
import { Route, Routes } from "react-router"
import "./App.css"
import { lazy, Suspense } from "react"
import ProtectedRoute from "./protectedRoute/ProtectedRoute"
import CustomLoader from "./components/CustomLoader/page"

// Lazy load components for better code splitting
const LandingPage = lazy(() => import("./components/LandingPage"))
const Home = lazy(() => import("./pages/home"))
const ExamSelectorPage = lazy(() => import("./pages/exam-selector"))
const ResultsPage = lazy(() => import("./pages/results"))
const LoginPage = lazy(() => import("./pages/auth/login"))
const SignupPage = lazy(() => import("./pages/auth/sign-up"))
const Checkout = lazy(() => import("./pages/checkout"))

// Loading component
const LoadingSpinner = () => (
  <CustomLoader />
)

const App = () => {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" >
          <Route path="login" element={<LoginPage />} />
          <Route path="signup" element={<SignupPage />} />
        </Route>
        <Route path="/home" element={<ProtectedRoute />}>
          <Route index element={<Home />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path=":examSelector" element={<ExamSelectorPage />} />
          <Route path=":examSelector/results" element={<ResultsPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App