
import { useState } from "react";


function Form() {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // Input fields ki values update karna
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Form submit karna
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setMessageType("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/users",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong");
      }

      setMessage("User registered successfully!");
      setMessageType("success");

      // Form clear karna
      setFormData({
        name: "",
        contact: "",
        address: "",
      });

    } catch (error) {
      setMessage(error.message || "Failed to register user");
      setMessageType("error");

    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="form-page">
      <div className="form-container">

        <div className="form-heading">
          <span className="form-tag">USER REGISTRATION</span>

          <h1>Create New User</h1>

          <p>
            Enter the information below to register a new user.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="name">Full Name</label>

            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact">Contact Number</label>

            <input
              type="tel"
              id="contact"
              name="contact"
              placeholder="Enter contact number"
              value={formData.contact}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Address</label>

            <textarea
              id="address"
              name="address"
              placeholder="Enter complete address"
              value={formData.address}
              onChange={handleChange}
              rows="4"
              required
            />
          </div>

          {message && (
            <p className={`form-message ${messageType}`}>
              {message}
            </p>
          )}

          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit User"}
          </button>

        </form>

      </div>
    </section>
  );
}

export default Form;
