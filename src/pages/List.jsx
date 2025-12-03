import { useEffect, useMemo, useState } from "react"
import toast from "react-hot-toast"
import axios from "axios"
import { useNavigate, Link } from "react-router-dom"

function ListPage() {
  const [tours, setTours] = useState([])
  const [loading, setLoading] = useState(true)
  const [q, setQ] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    const getTours = async () => {
      try {
        setLoading(true)
        const token = localStorage.getItem("token")
        const res = await axios.get("http://localhost:3000/tours", {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        })

        const data = res.data
        const toursList = Array.isArray(data) ? data : data.tours || data.data
        setTours(toursList || [])
      } catch (error) {
        console.log(error)
        toast.error(error?.response?.data?.message || error.message)
      } finally {
        setLoading(false)
      }
    }
    getTours()
  }, [])

  const handleDelete = async (id) => {
    try {
      if (!confirm("Bạn chắc chắn muốn xóa tour này?")) return
      const token = localStorage.getItem("token")
      await axios.delete(`http://localhost:3000/tours/${id}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })
      setTours((prev) => prev.filter((tour) => tour.id !== id))
      toast.success("Đã xóa tour")
    } catch (error) {
      console.log(error)
      toast.error(error?.response?.data?.message || error.message)
    }
  }

  const handleEdit = (id) => navigate(`/edit/${id}`)

  const formatDate = (d) => {
    if (!d) return "—"
    const obj = new Date(d)
    if (isNaN(obj.getTime())) return String(d)
    return obj.toLocaleDateString("vi-VN")
  }

  const filteredTours = useMemo(() => {
    if (!q.trim()) return tours
    const k = q.toLowerCase()
    return tours.filter((t) =>
      [t.name, t.destination, t.category].some((x) =>
        String(x || "").toLowerCase().includes(k)
      )
    )
  }, [tours, q])

  return (
    <div className="w-full px-2 md:px-6 py-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">
        <div>
          <h1 className="text-2xl font-semibold">Danh sách tour</h1>
          <p className="text-gray-500 text-sm">
            Quản lý các tour hiện có trong hệ thống
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/add"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
          >
            + Thêm tour
          </Link>
        </div>
      </div>

      {/* Search bar */}
      <div className="bg-white rounded-xl shadow-sm border p-3 md:p-4 mb-4">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <div className="flex-1">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Tìm theo tên, điểm đến, danh mục..."
              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div className="text-sm text-gray-500">
            Tổng: <span className="font-semibold text-gray-800">{tours.length}</span>{" "}
            tour
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-500">Đang tải dữ liệu...</div>
        ) : filteredTours.length === 0 ? (
          <div className="p-10 text-center">
            <div className="text-5xl mb-3">🧳</div>
            <h2 className="text-lg font-semibold mb-1">Chưa có tour nào</h2>
            <p className="text-gray-500 mb-4">
              Hãy thêm tour đầu tiên để bắt đầu quản lý.
            </p>
            <Link
              to="/add"
              className="inline-flex items-center px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              Thêm tour mới
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-[1200px] w-full text-sm">
              <thead className="bg-gray-50 text-gray-700">
                <tr>
                  <th className="px-4 py-3 border-b text-left w-16">#</th>
                  <th className="px-4 py-3 border-b text-left w-64">Ảnh</th>
                  <th className="px-4 py-3 border-b text-left min-w-[220px]">
                    Thông tin
                  </th>
                  <th className="px-4 py-3 border-b text-left min-w-[180px]">
                    Điểm đến
                  </th>
                  <th className="px-4 py-3 border-b text-left min-w-[140px]">
                    Thời lượng
                  </th>
                  <th className="px-4 py-3 border-b text-left min-w-[140px]">
                    Ngày khởi hành
                  </th>
                  <th className="px-4 py-3 border-b text-left min-w-[140px]">
                    Danh mục
                  </th>
                  <th className="px-4 py-3 border-b text-right min-w-[120px]">
                    Giá
                  </th>
                  <th className="px-4 py-3 border-b text-center min-w-[120px]">
                    Trạng thái
                  </th>
                  <th className="px-4 py-3 border-b text-left min-w-[280px]">
                    Mô tả
                  </th>
                  <th className="px-4 py-3 border-b text-center w-40">
                    Hành động
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredTours.map((tour, idx) => (
                  <tr key={tour.id} className="hover:bg-gray-50 align-top">
                    <td className="px-4 py-3 border-b text-gray-500">
                      {idx + 1}
                    </td>

                    <td className="px-4 py-3 border-b">
                      {tour.image ? (
                          <img
                            src={tour.image}
                            alt={tour.name}
                            className="w-52 h-32 md:w-56 md:h-36 object-cover rounded-xl border shadow-sm"
                            onError={(e) =>
                              (e.currentTarget.src =
                                "https://placehold.co/600x400?text=No+Image")
                                }
                          />

                      ) : (
                        <div className="w-52 h-32 md:w-56 md:h-36 flex items-center justify-center bg-gray-100 rounded-xl text-gray-400 border shadow-sm">
                          No image
                        </div>

                      )}
                    </td>

                    <td className="px-4 py-3 border-b">
                      <div className="font-semibold text-gray-900 line-clamp-2">
                        {tour.name}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        ID: {tour.id}
                      </div>
                    </td>

                    <td className="px-4 py-3 border-b">
                      {tour.destination || "—"}
                    </td>

                    <td className="px-4 py-3 border-b">
                      {tour.duration || "—"}
                    </td>

                    <td className="px-4 py-3 border-b">
                      {formatDate(tour.date)}
                    </td>

                    <td className="px-4 py-3 border-b">
                      {tour.category ? (
                        <span className="px-2 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">
                          {tour.category}
                        </span>
                      ) : (
                        "—"
                      )}
                    </td>

                    <td className="px-4 py-3 border-b text-right font-semibold">
                      {tour.price
                        ? `${tour.price.toLocaleString("vi-VN")} đ`
                        : "—"}
                    </td>

                    <td className="px-4 py-3 border-b text-center">
                      {tour.available ? (
                        <span className="px-2 py-1 rounded-full bg-green-50 text-green-700 text-xs font-semibold">
                          Còn chỗ
                        </span>
                      ) : (
                        <span className="px-2 py-1 rounded-full bg-red-50 text-red-700 text-xs font-semibold">
                          Hết chỗ
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-3 border-b whitespace-pre-wrap text-gray-700">
                      {tour.description || "—"}
                    </td>

                    <td className="px-4 py-3 border-b">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEdit(tour.id)}
                          className="px-3 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                        >
                          Sửa
                        </button>

                        <button
                          onClick={() => handleDelete(tour.id)}
                          className="px-3 py-1.5 rounded-lg bg-red-500 text-white hover:bg-red-600"
                        >
                          Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default ListPage
