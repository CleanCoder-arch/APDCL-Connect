import { useEffect, useState } from "react";

import { getDepartments } from "../../api/department.api";
import { getComplaintCategories } from "../../api/complaint.api";

const priorities = [
  "LOW",
  "MEDIUM",
  "HIGH",
  "CRITICAL",
];

const ComplaintForm = ({
  formData,
  setFormData,
  disabled = false,
}) => {
  const [departments, setDepartments] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    loadDropdowns();
  }, []);

  const loadDropdowns = async () => {
    try {
      const [departmentRes, categoryRes] = await Promise.all([
        getDepartments(),
        getComplaintCategories(),
      ]);

      setDepartments(
        departmentRes.data.data.departments || []
      );

      setCategories(
        categoryRes.data.data || []
      );
    } catch (err) {
      console.error(err);
      alert("Unable to load dropdown data.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 15,
      }}
    >
      {/* Complaint Title */}

      <div>
        <label>
          Complaint Title
        </label>

        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          disabled={disabled}
          placeholder="Enter complaint title"
          style={inputStyle}
        />
      </div>

      {/* Description */}

      <div>
        <label>
          Description
        </label>

        <textarea
          rows={5}
          name="description"
          value={formData.description}
          onChange={handleChange}
          disabled={disabled}
          placeholder="Describe the complaint..."
          style={textareaStyle}
        />
      </div>

      {/* Department */}

      <div>
        <label>
          Department
        </label>

        <select
          name="departmentId"
          value={formData.departmentId}
          onChange={handleChange}
          disabled={disabled}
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

      {/* Complaint Category */}

      <div>
        <label>
          Complaint Category
        </label>

        <select
          name="categoryId"
          value={formData.categoryId}
          onChange={handleChange}
          disabled={disabled}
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
        <label>
          Priority
        </label>

        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          disabled={disabled}
          style={inputStyle}
        >
          {priorities.map((priority) => (
            <option
              key={priority}
              value={priority}
            >
              {priority}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: 6,
  border: "1px solid #ccc",
  borderRadius: 6,
  fontSize: 14,
};

const textareaStyle = {
  ...inputStyle,
  resize: "vertical",
};

export default ComplaintForm;