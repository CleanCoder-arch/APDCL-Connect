import { useEffect, useState } from "react";

import { createComplaint } from "../api/complaint.api";
import { getDepartments } from "../api/department.api";
import { getComplaintCategories } from "../api/complaint.api";

import { useNavigate } from "react-router-dom";

const RaiseComplaint = () => {
  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loadingData, setLoadingData] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    departmentId: "",
    categoryId: "",
    priority: "MEDIUM",
    attachmentUrl: "",
    remarks: "",
  });

  // ==========================================
  // Load Departments & Categories
  // ==========================================

  useEffect(() => {
    const loadMasterData = async () => {
      try {
        const [departmentRes, categoryRes] =
          await Promise.all([
            getDepartments(),
            getComplaintCategories(),
          ]);

        setDepartments(
          departmentRes.data.data.departments || []
        );

        setCategories(
          categoryRes.data.data || []
        );
      } catch (error) {
        console.error(
          "Failed to load complaint data:",
          error
        );
      } finally {
        setLoadingData(false);
      }
    };

    loadMasterData();
  }, []);

  // ==========================================
  // Input Change
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================
  // Submit Complaint
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      await createComplaint(form);

      alert("Complaint raised successfully");

      navigate("/employee/complaints");

    } catch (error) {
      console.error(
        "Create complaint error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to raise complaint"
      );

    } finally {
      setSubmitting(false);
    }
  };

  if (loadingData) {
    return <h2>Loading complaint form...</h2>;
  }

  return (
    <div>

      {/* Page Header */}

      <div
        style={{
          marginBottom: "25px",
        }}
      >
        <h1
          style={{
            margin: 0,
            color: "#1e293b",
          }}
        >
          Raise Complaint
        </h1>

        <p
          style={{
            color: "#64748b",
            marginTop: "8px",
          }}
        >
          Submit a new complaint to the concerned
          department.
        </p>
      </div>

      {/* Complaint Form */}

      <form
        onSubmit={handleSubmit}
        style={{
          background: "#ffffff",
          padding: "30px",
          borderRadius: "12px",
          boxShadow:
            "0 4px 15px rgba(0,0,0,0.06)",
          maxWidth: "850px",
        }}
      >

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(2, 1fr)",
            gap: "20px",
          }}
        >

          {/* Title */}

          <div
            style={{
              gridColumn: "1 / -1",
            }}
          >
            <label>Complaint Title</label>

            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter complaint title"
              required
              minLength={5}
              style={inputStyle}
            />
          </div>

          {/* Department */}

          <div>
            <label>Department</label>

            <select
              name="departmentId"
              value={form.departmentId}
              onChange={handleChange}
              required
              style={inputStyle}
            >
              <option value="">
                Select Department
              </option>

              {departments.map((department) => (
                <option
                  key={department.id}
                  value={department.id}
                >
                  {department.department_name}
                </option>
              ))}
            </select>
          </div>

          {/* Category */}

          <div>
            <label>Complaint Category</label>

            <select
              name="categoryId"
              value={form.categoryId}
              onChange={handleChange}
              required
              style={inputStyle}
            >
              <option value="">
                Select Category
              </option>

              {categories.map((category) => (
                <option
                  key={category.id}
                  value={category.id}
                >
                  {category.category_name}
                </option>
              ))}
            </select>
          </div>

          {/* Priority */}

          <div>
            <label>Priority</label>

            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              required
              style={inputStyle}
            >
              <option value="LOW">
                LOW
              </option>

              <option value="MEDIUM">
                MEDIUM
              </option>

              <option value="HIGH">
                HIGH
              </option>

              <option value="CRITICAL">
                CRITICAL
              </option>
            </select>
          </div>

          {/* Attachment URL */}

          <div>
            <label>
              Attachment URL (Optional)
            </label>

            <input
              type="text"
              name="attachmentUrl"
              value={form.attachmentUrl}
              onChange={handleChange}
              placeholder="Enter attachment URL"
              style={inputStyle}
            />
          </div>

          {/* Description */}

          <div
            style={{
              gridColumn: "1 / -1",
            }}
          >
            <label>Description</label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe your complaint"
              required
              minLength={10}
              rows={5}
              style={{
                ...inputStyle,
                resize: "vertical",
              }}
            />
          </div>

          {/* Remarks */}

          <div
            style={{
              gridColumn: "1 / -1",
            }}
          >
            <label>
              Additional Remarks (Optional)
            </label>

            <textarea
              name="remarks"
              value={form.remarks}
              onChange={handleChange}
              placeholder="Enter additional remarks"
              rows={3}
              style={{
                ...inputStyle,
                resize: "vertical",
              }}
            />
          </div>

        </div>

        {/* Buttons */}

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "12px",
            marginTop: "25px",
          }}
        >

          <button
            type="button"
            onClick={() =>
              navigate("/employee/dashboard")
            }
            style={{
              padding: "12px 22px",
              border: "1px solid #cbd5e1",
              background: "#ffffff",
              borderRadius: "7px",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={submitting}
            style={{
              padding: "12px 22px",
              border: "none",
              background: "#2563eb",
              color: "#ffffff",
              borderRadius: "7px",
              cursor: submitting
                ? "not-allowed"
                : "pointer",
            }}
          >
            {submitting
              ? "Submitting..."
              : "Submit Complaint"}
          </button>

        </div>

      </form>

    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "8px",
  border: "1px solid #cbd5e1",
  borderRadius: "7px",
  boxSizing: "border-box",
  fontSize: "14px",
};

export default RaiseComplaint;