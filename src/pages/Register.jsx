import { useState } from "react"
import axios from "axios"
import toast from "react-hot-toast"
import { useNavigate, Link } from "react-router-dom"

function RegisterPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (form.password !== form.confirmPassword) {
      toast.error("Password nhập lại không khớp")
      return
    }

    try {
      await axios.post("http://localhost:3000/register", {
        email: form.email,
        password: form.password,
        name: form.name,
      })

      toast.success("Đăng ký thành công, mời đăng nhập")
      navigate("/login")
    } catch (err) {
      console.log(err)
      toast.error(err?.response?.data || err.message)
    }
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Đăng ký</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium mb-1">Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
            placeholder="Tên hiển thị"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-3 py-2"
            placeholder="abc@gmail.com"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Password</label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-3 py-2"
            placeholder="••••••••"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Confirm Password</label>
          <input
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-3 py-2"
            placeholder="••••••••"
          />
        </div>

        <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
          Đăng ký
        </button>
      </form>

      <p className="mt-4 text-sm text-gray-600">
        Đã có tài khoản?{" "}
        <Link to="/login" className="text-blue-600 underline">
          Đăng nhập
        </Link>
      </p>
    </div>
  )
}

export default RegisterPage
