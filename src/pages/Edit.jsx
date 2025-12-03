import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import axios from "axios"
import { useNavigate, useParams } from "react-router-dom"

function EditPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: "",
    destination: "",
    duration: "",
    price: "",
    image: "",
    description: "",
    available: "",
    category: "Tour noi dia",
    date: "",
  })

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getDetail = async () => {
      try {
        setLoading(true)
        const { data } = await axios.get(`http://localhost:3000/tours/${id}`)
        setForm({
          name: data.name || "",
          destination: data.destination || "",
          duration: data.duration || "",
          price: data.price ?? "",
          image: data.image || "",
          description: data.description || "",
          available: data.available ?? "",
          category: data.category || "Tour noi dia",
          date: data.date || "",
        })
      } catch (error) {
        console.log(error)
        toast.error(error?.response?.data?.message || error.message)
      } finally {
        setLoading(false)
      }
    }
    if (id) getDetail()
  }, [id])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.put(`http://localhost:3000/tours/${id}`, {
        ...form,
        price: Number(form.price),
        available: Number(form.available),
      })
      toast.success("Sửa thành công")
      navigate("/list")
    } catch (error) {
      console.log(error)
      toast.error(error?.response?.data?.message || error.message)
    }
  }

  if (loading) return <p className="p-6 text-gray-600">Đang tải dữ liệu...</p>

  return (
    <div className="p-6 max-w-2xl">
      <h1 className="text-2xl font-semibold mb-6">Cập nhật</h1>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block font-medium mb-1">Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Destination</label>
          <input
            name="destination"
            value={form.destination}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Duration</label>
          <input
            name="duration"
            value={form.duration}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Date</label>
          <input
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 bg-white"
          >
            <option value="Tour noi dia">Tour noi dia</option>
            <option value="Tour quoc te">Tour quoc te</option>
          </select>
        </div>

        <div>
          <label className="block font-medium mb-1">Price</label>
          <input
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Available</label>
          <input
            name="available"
            type="number"
            value={form.available}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Image URL / Base64</label>
          <input
            name="image"
            value={form.image}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
          />
          {form.image && (
            <img
              src={form.image}
              alt="preview"
              className="mt-2 w-48 h-32 object-cover rounded border"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          )}
        </div>

        <div>
          <label className="block font-medium mb-1">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>

        <button className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Submit
        </button>
      </form>
    </div>
  )
}

export default EditPage
