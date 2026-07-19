import api from "./api";

const employeeService = {

    // Get Employees
    getEmployees(params = {}) {
        return api.get("/employees", {
            params,
        });
    },

    // Get Employee By ID
    getEmployeeById(id) {
        return api.get(`/employees/${id}`);
    },

    // Create Employee
    createEmployee(data) {
        return api.post("/employees", data);
    },

    // Update Employee
    updateEmployee(id, data) {
        return api.put(`/employees/${id}`, data);
    },

    // Soft Delete Employee
    deleteEmployee(id) {
        return api.delete(`/employees/${id}`);
    }

};

export default employeeService;