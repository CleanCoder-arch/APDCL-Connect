const supabase = require("../../config/supabase");

class DashboardService {

    async getDashboardStats() {

        // ==========================================
        // Total Employees
        // ==========================================

        const {
            count: totalEmployees,
            error: employeeError
        } = await supabase
            .from("employees")
            .select("*", {
                count: "exact",
                head: true
            });

        if (employeeError) throw employeeError;

        // ==========================================
        // Total Departments
        // ==========================================

        const {
            count: totalDepartments,
            error: departmentError
        } = await supabase
            .from("departments")
            .select("*", {
                count: "exact",
                head: true
            });

        if (departmentError) throw departmentError;

        // ==========================================
        // Total Roles
        // ==========================================

        const {
            count: totalRoles,
            error: roleError
        } = await supabase
            .from("roles")
            .select("*", {
                count: "exact",
                head: true
            });

        if (roleError) throw roleError;

        // ==========================================
        // Complaint Statistics
        // ==========================================

        const {
            data: complaints,
            error: complaintError
        } = await supabase
            .from("complaints")
            .select("status, priority");

        if (complaintError) throw complaintError;

        const complaintStatistics = {
            total: complaints.length,
            open: 0,
            assigned: 0,
            inProgress: 0,
            resolved: 0,
            closed: 0
        };

        const priorityStatistics = {
            HIGH: 0,
            MEDIUM: 0,
            LOW: 0
        };

        complaints.forEach((complaint) => {

            switch (complaint.status) {

                case "OPEN":
                    complaintStatistics.open++;
                    break;

                case "ASSIGNED":
                    complaintStatistics.assigned++;
                    break;

                case "IN_PROGRESS":
                    complaintStatistics.inProgress++;
                    break;

                case "RESOLVED":
                    complaintStatistics.resolved++;
                    break;

                case "CLOSED":
                    complaintStatistics.closed++;
                    break;

                default:
                    break;
            }

            switch (complaint.priority) {

                case "HIGH":
                    priorityStatistics.HIGH++;
                    break;

                case "MEDIUM":
                    priorityStatistics.MEDIUM++;
                    break;

                case "LOW":
                    priorityStatistics.LOW++;
                    break;

                default:
                    break;
            }

        });

        // ==========================================
        // Recent Employees
        // ==========================================

        const {
            data: recentEmployees,
            error: recentEmployeeError
        } = await supabase
            .from("employees")
            .select(`
                id,
                employee_code,
                full_name,
                email,
                phone,
                status,
                created_at,
                departments (
                    department_name
                ),
                designations (
                    designation_name
                )
            `)
            .order("created_at", {
                ascending: false
            })
            .limit(5);

        if (recentEmployeeError) throw recentEmployeeError;

        // ==========================================
        // Recent Complaints
        // ==========================================

        const {
            data: recentComplaints,
            error: recentComplaintError
        } = await supabase
            .from("complaints")
            .select(`
                id,
                complaint_number,
                title,
                priority,
                status,
                created_at,
                employees!complaints_employee_id_fkey (
                    full_name
                )
            `)
            .order("created_at", {
                ascending: false
            })
            .limit(5);

        if (recentComplaintError) throw recentComplaintError;

        // ==========================================
        // Final Response
        // ==========================================

        return {

            employees: {

                statistics: {
                    total: totalEmployees
                },

                recent: recentEmployees

            },

            departments: {

                statistics: {
                    total: totalDepartments
                }

            },

            roles: {

                statistics: {
                    total: totalRoles
                }

            },

            complaints: {

                statistics: complaintStatistics,

                priorityStatistics,

                recent: recentComplaints

            }

        };

    }

    // ==========================================================
    // STATUS CHART
    // ==========================================================

    async getStatusChart() {

        const {
            data,
            error
        } = await supabase
            .from("complaints")
            .select("status");

        if (error) throw error;

        const chart = [
            { name: "Open", value: 0 },
            { name: "Assigned", value: 0 },
            { name: "In Progress", value: 0 },
            { name: "Resolved", value: 0 },
            { name: "Closed", value: 0 }
        ];

        data.forEach(item => {

            switch (item.status) {

                case "OPEN":
                    chart[0].value++;
                    break;

                case "ASSIGNED":
                    chart[1].value++;
                    break;

                case "IN_PROGRESS":
                    chart[2].value++;
                    break;

                case "RESOLVED":
                    chart[3].value++;
                    break;

                case "CLOSED":
                    chart[4].value++;
                    break;

                default:
                    break;

            }

        });

        return chart;

    }

    // ==========================================================
    // PRIORITY CHART
    // ==========================================================

    async getPriorityChart() {

        const {
            data,
            error
        } = await supabase
            .from("complaints")
            .select("priority");

        if (error) throw error;

        const chart = [
            { name: "High", value: 0 },
            { name: "Medium", value: 0 },
            { name: "Low", value: 0 }
        ];

        data.forEach(item => {

            switch (item.priority) {

                case "HIGH":
                    chart[0].value++;
                    break;

                case "MEDIUM":
                    chart[1].value++;
                    break;

                case "LOW":
                    chart[2].value++;
                    break;

                default:
                    break;

            }

        });

        return chart;

    }

    // ==========================================================
    // MONTHLY CHART
    // ==========================================================

    async getMonthlyChart() {

        const {
            data,
            error
        } = await supabase
            .from("complaints")
            .select("created_at");

        if (error) throw error;

        const chart = [
            { month: "Jan", complaints: 0 },
            { month: "Feb", complaints: 0 },
            { month: "Mar", complaints: 0 },
            { month: "Apr", complaints: 0 },
            { month: "May", complaints: 0 },
            { month: "Jun", complaints: 0 },
            { month: "Jul", complaints: 0 },
            { month: "Aug", complaints: 0 },
            { month: "Sep", complaints: 0 },
            { month: "Oct", complaints: 0 },
            { month: "Nov", complaints: 0 },
            { month: "Dec", complaints: 0 }
        ];

        data.forEach(item => {

            const month = new Date(item.created_at).getMonth();

            chart[month].complaints++;

        });

        return chart;

    }

    async getEmployeeDashboard(employeeId) {

    // My Posts
    const { data: posts } = await supabase
        .from("posts")
        .select(`
            id,
            title,
            content,
            created_at
        `)
        .eq("employee_id", employeeId)
        .order("created_at", { ascending: false });

    // My Votes
    const { count: engagedQueries } = await supabase
        .from("post_votes")
        .select("*", { count: "exact", head: true })
        .eq("employee_id", employeeId);

    // Votes on my posts
    const postIds = posts.map(post => post.id);

    let peopleEngaged = 0;

    if (postIds.length > 0) {

        const { count } = await supabase
            .from("post_votes")
            .select("*", {
                count: "exact",
                head: true,
            })
            .in("post_id", postIds);

        peopleEngaged = count || 0;
    }

    return {

        engagedQueries,

        peopleEngaged,

        postCount: posts.length,

        posts,
    };
}

}

module.exports = new DashboardService();