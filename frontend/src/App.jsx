
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

// Django API URL
const API_URL = "http://127.0.0.1:8000/api/students/";

function App() {

    const [students, setStudents] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        course: ""
    });

    const [editId, setEditId] = useState(null);

    const [loading, setLoading] = useState(false);


    // GET - Fetch all students
    const getStudents = async () => {

        try {

            setLoading(true);

            const response = await axios.get(API_URL);

            setStudents(response.data);

        } catch (error) {

            console.error("GET API ERROR:", error);

            alert(
                error.response?.data
                    ? JSON.stringify(error.response.data)
                    : error.message
            );

        } finally {

            setLoading(false);

        }

    };


    // Call GET API when component loads
    useEffect(() => {

        getStudents();

    }, []);


    // Handle input changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

    };


    // POST - Add student
    // PUT - Update student
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            if (editId !== null) {

                const response = await axios.put(
                    `${API_URL}${editId}/`,
                    formData
                );

                alert("Student updated successfully!");

            } else {

                const response = await axios.post(
                    API_URL,
                    formData
                );

                alert("Student added successfully!");

            }

            // Clear form
            setFormData({
                name: "",
                email: "",
                course: ""
            });

            // Reset edit ID
            setEditId(null);

            // Refresh student list
            await getStudents();

        } catch (error) {

            console.error("POST / PUT API ERROR:", error);

            if (error.response) {

                alert(
                    "Error: " +
                    JSON.stringify(error.response.data)
                );

            } else if (error.request) {

                alert(
                    "Django server is not responding. Check backend server."
                );

            } else {

                alert(error.message);

            }

        }

    };


    // Edit student
    const handleEdit = (student) => {

        setFormData({

            name: student.name,
            email: student.email,
            course: student.course

        });

        setEditId(student.id);

    };


    // Cancel editing
    const handleCancel = () => {

        setFormData({
            name: "",
            email: "",
            course: ""
        });

        setEditId(null);

    };


    // DELETE - Delete student
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmDelete) return;

        try {

            await axios.delete(`${API_URL}${id}/`);

            alert("Student deleted successfully!");

            await getStudents();

        } catch (error) {

            console.error("DELETE API ERROR:", error);

            if (error.response) {

                alert(JSON.stringify(error.response.data));

            } else {

                alert("Unable to connect to Django server.");

            }

        }

    };


    return (

        <div className="container">

            <h1>Student Management System</h1>


            {/* STUDENT FORM */}

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter student name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="course"
                    placeholder="Enter course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                />


                <button type="submit">

                    {editId !== null
                        ? "Update Student"
                        : "Add Student"}

                </button>


                {editId !== null && (

                    <button
                        type="button"
                        onClick={handleCancel}
                    >
                        Cancel
                    </button>

                )}

            </form>


            {/* STUDENT LIST */}

            <h2>Student List</h2>


            {loading ? (

                <p>Loading students...</p>

            ) : (

                <table>

                    <thead>

                        <tr>

                            <th>ID</th>

                            <th>Name</th>

                            <th>Email</th>

                            <th>Course</th>

                            <th>Actions</th>

                        </tr>

                    </thead>


                    <tbody>

                        {students.length > 0 ? (

                            students.map((student) => (

                                <tr key={student.id}>

                                    <td>{student.id}</td>

                                    <td>{student.name}</td>

                                    <td>{student.email}</td>

                                    <td>{student.course}</td>

                                    <td>

                                        <button
                                            type="button"
                                            onClick={() => handleEdit(student)}
                                        >
                                            Edit
                                        </button>


                                        <button
                                            type="button"
                                            onClick={() => handleDelete(student.id)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td colSpan="5">
                                    No students found
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            )}

        </div>

    );

}

export default App;
