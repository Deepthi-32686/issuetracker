import { useEffect, useState } from "react";

import {
  getIssues,
  createIssue,
  deleteIssue,
  updateIssue,
} from "./services/api";

import "./App.css";

function App() {

  // LOCAL STORAGE
  const [issues, setIssues] = useState(() => {

    const savedIssues = localStorage.getItem("issues");

    return savedIssues ? JSON.parse(savedIssues) : [];

  });

  // FORM STATES
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");

  // EDIT
  const [editingId, setEditingId] = useState(null);

  // SEARCH + FILTER
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  // DARK MODE
  const [darkMode, setDarkMode] = useState(false);

  // FETCH ISSUES
  useEffect(() => {

    fetchIssues();

  }, []);

  // SAVE TO LOCAL STORAGE
  useEffect(() => {

    localStorage.setItem(
      "issues",
      JSON.stringify(issues)
    );

  }, [issues]);

  // GET ISSUES
  const fetchIssues = async () => {

    try {

      const response = await getIssues();

      if (response.data.length > 0) {

        setIssues(response.data);

      }

    } catch (error) {

      console.error(
        "Backend not running. Using local storage."
      );

    }
  };

  // ADD ISSUE
  const handleSubmit = async (e) => {

    e.preventDefault();

    const newIssue = {
      title,
      description,
      status,
      priority,
    };

    try {

      await createIssue(newIssue);

      alert("Issue Created Successfully");

      clearForm();

      fetchIssues();

    } catch (error) {

      console.error(
        "Error creating issue:",
        error
      );

    }
  };

  // DELETE ISSUE
  const handleDelete = async (id) => {

    try {

      await deleteIssue(id);

      alert("Issue Deleted Successfully");

      fetchIssues();

    } catch (error) {

      console.error(
        "Error deleting issue:",
        error
      );

    }
  };

  // MARK COMPLETED
  const handleUpdate = async (issue) => {

    const updatedIssue = {
      ...issue,
      status: "Completed",
    };

    try {

      await updateIssue(
        issue.id,
        updatedIssue
      );

      alert("Issue Updated Successfully");

      fetchIssues();

    } catch (error) {

      console.error(
        "Error updating issue:",
        error
      );

    }
  };

  // EDIT ISSUE
  const handleEdit = (issue) => {

    setEditingId(issue.id);

    setTitle(issue.title);
    setDescription(issue.description);
    setStatus(issue.status);
    setPriority(issue.priority);

  };

  // SAVE EDIT
  const handleSaveEdit = async (e) => {

    e.preventDefault();

    const updatedIssue = {
      id: editingId,
      title,
      description,
      status,
      priority,
    };

    try {

      await updateIssue(
        editingId,
        updatedIssue
      );

      alert("Issue Edited Successfully");

      clearForm();

      setEditingId(null);

      fetchIssues();

    } catch (error) {

      console.error(
        "Error editing issue:",
        error
      );

    }
  };

  // CLEAR FORM
  const clearForm = () => {

    setTitle("");
    setDescription("");
    setStatus("");
    setPriority("");

  };

  // FILTER ISSUES
  const filteredIssues = issues.filter((issue) => {

    const matchesSearch =
      issue.title
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filterStatus === "All" ||
      issue.status === filterStatus;

    return matchesSearch && matchesFilter;

  });

  // DASHBOARD COUNTS
  const totalIssues = issues.length;

  const completedIssues = issues.filter(
    (issue) => issue.status === "Completed"
  ).length;

  const pendingIssues = issues.filter(
    (issue) => issue.status !== "Completed"
  ).length;

  return (

    <div className={
      darkMode
        ? "container dark-mode"
        : "container"
    }>

      {/* TOP BAR */}

      <div className="top-bar">

        <h1 className="heading">
          Issue Tracker
        </h1>

        <button
          className="theme-btn"
          onClick={() =>
            setDarkMode(!darkMode)
          }
        >
          {darkMode
            ? "Light Mode"
            : "Dark Mode"}
        </button>

      </div>

      {/* DASHBOARD */}

      <div className="dashboard">

        <div className="dashboard-card total-card">
          <h2>{totalIssues}</h2>
          <p>Total Issues</p>
        </div>

        <div className="dashboard-card completed-card">
          <h2>{completedIssues}</h2>
          <p>Completed</p>
        </div>

        <div className="dashboard-card pending-card">
          <h2>{pendingIssues}</h2>
          <p>Pending</p>
        </div>

      </div>

      {/* FORM */}

      <div className="form-container">

        <h2>
          {editingId
            ? "Edit Issue"
            : "Create Issue"}
        </h2>

        <form
          onSubmit={
            editingId
              ? handleSaveEdit
              : handleSubmit
          }
        >

          <input
            type="text"
            placeholder="Enter Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="input-box"
            required
          />

          <input
            type="text"
            placeholder="Enter Description"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            className="input-box"
            required
          />

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
            className="input-box"
            required
          >
            <option value="">
              Select Status
            </option>

            <option value="Pending">
              Pending
            </option>

            <option value="Completed">
              Completed
            </option>

          </select>

          <select
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value)
            }
            className="input-box"
            required
          >
            <option value="">
              Select Priority
            </option>

            <option value="High">
              High
            </option>

            <option value="Medium">
              Medium
            </option>

            <option value="Low">
              Low
            </option>

          </select>

          <button
            type="submit"
            className="add-btn"
          >
            {editingId
              ? "Save Changes"
              : "Add Issue"}
          </button>

        </form>

      </div>

      {/* SEARCH + FILTER */}

      <div className="search-filter">

        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="input-box"
        />

        <select
          value={filterStatus}
          onChange={(e) =>
            setFilterStatus(e.target.value)
          }
          className="input-box"
        >

          <option value="All">
            All
          </option>

          <option value="Pending">
            Pending
          </option>

          <option value="Completed">
            Completed
          </option>

        </select>

      </div>

      {/* ISSUE LIST */}

      <h2>All Issues</h2>

      {filteredIssues.length === 0 ? (

        <p>No issues found</p>

      ) : (

        filteredIssues.map((issue) => (

          <div
            key={issue.id}
            className="issue-card"
          >

            <h3>{issue.title}</h3>

            <p>{issue.description}</p>

            <p>
              Status:
              <span
                className={
                  issue.status === "Completed"
                    ? "completed-status"
                    : "pending-status"
                }
              >
                {" "}
                {issue.status}
              </span>
            </p>

            <p>
              Priority:
              <span
                className={
                  issue.priority === "High"
                    ? "high-priority"
                    : issue.priority === "Medium"
                    ? "medium-priority"
                    : "low-priority"
                }
              >
                {" "}
                {issue.priority}
              </span>
            </p>

            <div className="button-group">

              <button
                onClick={() =>
                  handleDelete(issue.id)
                }
                className="delete-btn"
              >
                Delete
              </button>

              <button
                onClick={() =>
                  handleUpdate(issue)
                }
                className="update-btn"
              >
                Mark Completed
              </button>

              <button
                onClick={() =>
                  handleEdit(issue)
                }
                className="edit-btn"
              >
                Edit
              </button>

            </div>

          </div>
        ))
      )}

    </div>
  );
}

export default App;