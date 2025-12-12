import { useEffect, useState } from "react";

function App() {
  const [userData, setUserData] = useState({});
  let [dataList, setDataList] = useState([]);
  const [filteredList, setFilteredList] = useState([]);

  useEffect(() => {
    const oldData = JSON.parse(localStorage.getItem("List")) || [];
    setDataList(oldData);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!userData.id) {
      let newList = [...dataList, { ...userData, id: Date.now() }];
      setDataList(newList);
      localStorage.setItem("List", JSON.stringify(newList));
    } else {
      const updatedList = dataList.map((u) =>
        u.id === userData.id ? userData : u
      );
      localStorage.setItem("List", JSON.stringify(updatedList));
      setDataList(updatedList);
    }
    setUserData({});
  }
  console.log(userData);

  function handleUserInput(e) {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  }

  function handleDelete(id) {
    let updatedList = dataList.filter((user) => user.id !== id);
    setDataList(updatedList);
    localStorage.setItem("List", JSON.stringify(updatedList));
  }

  function handleEdit(id) {
    let clickedUser = dataList.find((user) => user.id === id);
    setUserData(clickedUser);
  }

  function handleSearch(e) {
    if (e.target.value === "") {
      setFilteredList([]);
      return;
    }
    const value = e.target.value.toLowerCase().trim();
    let result = dataList.filter((user) =>
      user.username.toLowerCase().includes(value)
    );
    if (result) {
      setFilteredList(result);
    }
  }

  return (
    <>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8">
            {/* Search Box */}
            <div className="mb-4">
              <label htmlFor="search" className="form-label fw-semibold">
                Search User
              </label>
              <input
                type="search"
                name="searchUserData"
                id="search"
                className="form-control form-control-lg shadow-sm"
                placeholder="Search by username..."
                onChange={handleSearch}
              />
            </div>

            {/* Form Card */}
            <div className="card border-0 shadow-lg rounded-4 p-4 mb-5">
              <h2 className="text-center fw-bold mb-4 text-primary">Sign Up</h2>

              <form method="post" onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="userName" className="form-label fw-semibold">
                    User Name
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    name="username"
                    value={userData.username || ""}
                    id="userName"
                    placeholder="Enter your name"
                    onChange={handleUserInput}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">
                    User Email
                  </label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    value={userData.email || ""}
                    name="email"
                    id="email"
                    placeholder="Enter email"
                    onChange={handleUserInput}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="password" className="form-label fw-semibold">
                    User Password
                  </label>
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    name="password"
                    value={userData.password || ""}
                    id="password"
                    placeholder="Enter password"
                    onChange={handleUserInput}
                    autoComplete="new-password"
                    minLength="8"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100 py-2 fs-5 mt-3 shadow-sm"
                >
                  Submit
                </button>
              </form>
            </div>

            {/* Table Section */}
            <div className="table-responsive shadow-lg rounded-4">
              <table className="table table-hover table-striped table-bordered align-middle text-center">
                <thead className="table-primary">
                  <tr>
                    <th>#</th>
                    <th>User Name</th>
                    <th>Email</th>
                    <th>Password</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {(filteredList.length > 0 ? filteredList : dataList).map(
                    (user, index) => {
                      return (
                        <tr key={user.id}>
                          <td className="fw-bold">{index + 1}</td>
                          <td>{user.username}</td>
                          <td>{user.email}</td>
                          <td>{user.password}</td>
                          <td className="d-flex gap-2 justify-content-center">
                            <button
                              type="button"
                              className="btn btn-danger btn-sm px-3"
                              onClick={() => handleDelete(user.id)}
                            >
                              Delete
                            </button>

                            <button
                              type="button"
                              className="btn btn-warning btn-sm px-3"
                              onClick={() => handleEdit(user.id)}
                            >
                              Edit
                            </button>
                          </td>
                        </tr>
                      );
                    }
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
