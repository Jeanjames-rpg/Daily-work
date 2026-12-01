const { useEffect } = require("react");
const { useState } = require("react");

const API_URL = "http://localhost:3000/students";

function App() {
  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: ""
  });

  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const fetchStudents = async () => {
    try {
      const response = await axios.get(API_URL);
      setStudents(response.data);
      setError("");
    } catch (error) {
      setError("Unable to load students. check ur backend");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handlechange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const studentData = {
        ...formData,
        age: Number(formData.age)
      };

      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, studentData);
      } else {
        await axios.post(API_URL, studentData);
      }

      setFormData({
        name: "",
        email: "",
        age: ""
      });

      setEditingId(null);
      setError("");

      fetchStudents();
    } catch(error) {
      setError(
        error.response?.data?.message ||
        "Something went wrong"
      );
    }
  };

  const handleEdit = (student) => {
    setFormData({
      name: student.name,
      email: student.email,
      age: student.age
    });

    setEditingId(student._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are u sure u want to delete?")) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchStudents();
    } catch (error) {
      setError("Unable to delete student");
    }
  };

  const handleCancel = () => {
    setEditingId(null);

    setFormData({
      name: "",
      email: "",
      age: ""
    });
  };

  return (
    <div>

      <h1>Student Management</h1>
      <p>
        Manage your student records
      </p>
      
    </div>
  )
}