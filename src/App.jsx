import { Routes, Route, NavLink, useNavigate, Navigate } from "react-router-dom"
import { Toaster } from "react-hot-toast"
import { useEffect, useState } from "react"

import List from "./pages/List"
import Add from "./pages/Add"
import Edit from "./pages/Edit"
import Login from "./pages/Login"
import Register from "./pages/Register"

// ✅ PrivateRoute ngay trong App cho gọn
function PrivateRoute({ children }) {
  const token = localStorage.getItem("token")
  if (!token) return <Navigate to="/login" replace />
  return children
}

function App() {
  const navigate = useNavigate()
  const [isAuth, setIsAuth] = useState(false)

  // ✅ check token khi load app + sync nếu đổi token ở tab khác
  useEffect(() => {
    const syncAuth = () => {
      const token = localStorage.getItem("token")
      setIsAuth(!!token)
    }

    syncAuth()
    window.addEventListener("storage", syncAuth)
    return () => window.removeEventListener("storage", syncAuth)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    setIsAuth(false)
    navigate("/login")
  }

  return (
    <>
      <nav className="bg-blue-600 text-white shadow">
        <div className="w-full mx-auto px-4 h-16 flex items-center justify-between">
          <NavLink to="/" className="text-xl font-semibold">
            <strong>WEB501 App</strong>
          </NavLink>

          <div className="hidden md:flex items-center space-x-8">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? "text-yellow-200 font-semibold" : "hover:text-gray-200"
              }
            >
              Trang chủ
            </NavLink>

            <NavLink
              to="/list"
              className={({ isActive }) =>
                isActive ? "text-yellow-200 font-semibold" : "hover:text-gray-200"
              }
            >
              Danh sách
            </NavLink>

          
            {/* ✅ Menu theo trạng thái login */}
            {!isAuth ? (
              <>
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    isActive ? "text-yellow-200 font-semibold" : "hover:text-gray-200"
                  }
                >
                  Đăng nhập
                </NavLink>

                <NavLink
                  to="/register"
                  className={({ isActive }) =>
                    isActive ? "text-yellow-200 font-semibold" : "hover:text-gray-200"
                  }
                >
                  Đăng ký
                </NavLink>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="hover:text-gray-200 font-semibold"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </nav>

      <main className="w-full mx-auto mt-10 px-2 md:px-6">
        <Routes>
          <Route
            path="/"
            element={
              <div className="text-center">
                <h1 className="text-4xl font-bold mb-4">
                  Chào mừng đến với WEB501
                </h1>
                <p className="text-lg text-gray-600">
                  Ứng dụng quản lý dữ liệu
                </p>
              </div>
            }
          />

          {/* ✅ Protected routes */}
          <Route
            path="/list"
            element={
              <PrivateRoute>
                <List />
              </PrivateRoute>
            }
          />
          <Route
            path="/add"
            element={
              <PrivateRoute>
                <Add />
              </PrivateRoute>
            }
          />
          <Route
            path="/edit/:id"
            element={
              <PrivateRoute>
                <Edit />
              </PrivateRoute>
            }
          />

          {/* ✅ Public routes nhưng đã login thì đá về /list */}
          <Route
            path="/login"
            element={
              isAuth ? (
                <Navigate to="/list" replace />
              ) : (
                <Login setIsAuth={setIsAuth} />
              )
            }
          />
          <Route
            path="/register"
            element={isAuth ? <Navigate to="/list" replace /> : <Register />}
          />

          <Route
            path="*"
            element={
              <div className="text-center">
                <h1 className="text-3xl font-bold mb-2">404</h1>
                <p className="text-gray-600">Không tìm thấy trang</p>
              </div>
            }
          />
        </Routes>
      </main>

      <Toaster position="top-right" />
    </>
  )
}

export default App
