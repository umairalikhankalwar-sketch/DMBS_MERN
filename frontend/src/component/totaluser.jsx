
import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api/users";

function TotalUser() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editUser, setEditUser] = useState(null);

  // GET: Fetch all users from backend
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to fetch users");
      }

      setUsers(result.data || []);
    } catch (err) {
      setError("Backend connection failed. Check your server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // DELETE: Remove user
  const deleteUser = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Delete failed");
      }

      setUsers((previousUsers) =>
        previousUsers.filter((user) => user.id !== id)
      );

      if (editUser?.id === id) {
        setEditUser(null);
      }
    } catch (err) {
      setError(err.message || "Could not delete user");
    }
  };

  // PUT: Update user
  const updateUser = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(`${API_URL}/${editUser.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: editUser.name,
          contact: editUser.contact,
          address: editUser.address,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Update failed");
      }

      await fetchUsers();
      setEditUser(null);
    } catch (err) {
      setError(err.message || "Could not update user");
    }
  };

  return (
    <main className="users-page">
      <div className="users-container">

        {/* Page Heading */}
        <div className="users-heading">
          <div>
            <span>USER MANAGEMENT SYSTEM</span>
            <h1>Total Users</h1>
            <p>Manage and view all registered users.</p>
          </div>

          <button
            className="refresh-btn"
            onClick={fetchUsers}
            disabled={loading}
          >
            {loading ? "Loading..." : "↻ Refresh Users"}
          </button>
        </div>

        {/* Total Users Count */}
        <div className="total-card">
          <p>Total Registered Users</p>
          <h2>{users.length}</h2>
        </div>

        {/* Error Message */}
        {error && (
          <div className="users-error">
            {error}
          </div>
        )}

        {/* Users Table */}
        {loading ? (
          <div className="empty-state">
            <h3>Loading Users...</h3>
            <p>Please wait while we fetch your data.</p>
          </div>
        ) : users.length === 0 ? (
          <div className="empty-state">
            <h3>No Users Found</h3>
            <p>Submit the registration form to add your first user.</p>
          </div>
        ) : (
          <div className="users-table-wrapper">
            <table className="users-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>User Name</th>
                  <th>Contact Number</th>
                  <th>Address</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>#{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.contact}</td>
                    <td>{user.address}</td>

                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => setEditUser({ ...user })}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteUser(user.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Edit User Form */}
        {editUser && (
          <div className="edit-section">
            <h2>Edit User</h2>

            <form onSubmit={updateUser}>
              <input
                type="text"
                placeholder="User Name"
                value={editUser.name}
                onChange={(e) =>
                  setEditUser({
                    ...editUser,
                    name: e.target.value,
                  })
                }
                required
              />

              <input
                type="tel"
                placeholder="Contact Number"
                value={editUser.contact}
                onChange={(e) =>
                  setEditUser({
                    ...editUser,
                    contact: e.target.value,
                  })
                }
                required
              />

              <textarea
                placeholder="Address"
                value={editUser.address}
                onChange={(e) =>
                  setEditUser({
                    ...editUser,
                    address: e.target.value,
                  })
                }
                required
              />

              <button type="submit">
                Save Changes
              </button>

              <button
                type="button"
                onClick={() => setEditUser(null)}
              >
                Cancel
              </button>
            </form>
          </div>
        )}

      </div>
    </main>
  );
}

export default TotalUser;
