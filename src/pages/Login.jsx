import { useState } from "react"
import axios from "axios"
import toast from "react-hot-toast"
import { useNavigate, Link } from "react-router-dom"

function LoginPage({ setIsAuth }) {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post("http://localhost:3000/login", {
        email,
        password,
      })

      // json-server-auth trả về: { accessToken, user }
      const { accessToken, user } = res.data

      // ✅ Lưu token & user vào localStorage
      localStorage.setItem("token", accessToken)
      localStorage.setItem("user", JSON.stringify(user))

      // ✅ báo cho App biết đã login
      if (setIsAuth) setIsAuth(true)

      toast.success("Đăng nhập thành công")
      navigate("/list")
    } catch (err) {
      console.log(err)
      toast.error(err?.response?.data || err.message)
    }
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Đăng nhập</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>

        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
          Đăng nhập
        </button>
      </form>

      <p className="mt-4 text-sm text-gray-600">
        Chưa có tài khoản?{" "}
        <Link to="/register" className="text-blue-600 underline">
          Đăng ký
        </Link>
      </p>
    </div>
  )
}

export default LoginPage
