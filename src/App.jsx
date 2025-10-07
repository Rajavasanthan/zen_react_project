import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import { useFormik } from "formik";

function App() {
  let apiUrl = "https://node-js-japc.onrender.com";
  const [users, setUsers] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(null);

  const getUsers = async () => {
    try {
      const usersData = await axios.get(`${apiUrl}/user`);
      setUsers(usersData.data);
    } catch (error) {
      alert("Error", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      const deleteConfirm = confirm(
        "Are you sure do you want to delete this user?"
      );
      if (deleteConfirm) {
        await axios.delete(`${apiUrl}/user/${id}`);
        await getUsers();
      }
    } catch (error) {
      alert("Error", error);
    }
  };
  const handleEdit = async (user) => {
    console.log(user);
    try {
      setCurrentUserId(user._id);
      formik.setValues({
        name: user.name,
        email: user.email,
      });
    } catch (error) {
      alert("Error", error);
    }
  };

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
    },
    validate: (values) => {
      let error = {};
      if (!values.name) {
        error.name = "Please enter your name";
      }

      if (!values.email) {
        error.email = "Please enter your email";
      }
      console.log(error);
      return error;
    },
    onSubmit: async (values) => {
      try {
        if (currentUserId) {
          await axios.put(`${apiUrl}/user/${currentUserId}`, values);
          setCurrentUserId(null);
        } else {
          await axios.post(`${apiUrl}/user`, values);
        }

        // alert("User created");
        formik.resetForm();
        getUsers();
      } catch (error) {
        alert("Error", error);
      }
    },
  });

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div>
      <form onSubmit={formik.handleSubmit}>
        <label htmlFor="">Name</label>
        <input
          type="text"
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
        />
        <br />
        <label htmlFor="">Email</label>
        <input
          type="text"
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
        />
        <br />
        <input type="submit" value={"Submit"} />
      </form>

      <div>
        <table border={1}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              return (
                <tr>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <button
                      onClick={() => {
                        handleEdit(user);
                      }}
                    >
                      Edit
                    </button>{" "}
                    |{" "}
                    <button
                      onClick={() => {
                        handleDelete(user._id);
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
