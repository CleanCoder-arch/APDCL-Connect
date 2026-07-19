const supabase = require("../../config/supabase");

class ComplaintService {

    async createComplaint(employeeId, complaintData) {

        // Get latest complaint number
        const { data: latestComplaint } = await supabase
            .from("complaints")
            .select("complaint_number")
            .order("created_at", { ascending: false })
            .limit(1)
            .maybeSingle();

        let nextNumber = 1;

        if (latestComplaint) {
            nextNumber =
                parseInt(
                    latestComplaint.complaint_number.replace("CMP", "")
                ) + 1;
        }

        const complaintNumber =
            `CMP${String(nextNumber).padStart(6, "0")}`;

        const { data, error } = await supabase
            .from("complaints")
            .insert({

                complaint_number: complaintNumber,

                title: complaintData.title,

                description: complaintData.description,

                employee_id: employeeId,

                department_id: complaintData.departmentId,

                category_id: complaintData.categoryId,

                priority: complaintData.priority,

                status: "OPEN",

                attachment_url:
                    complaintData.attachmentUrl || null,

                remarks:
                    complaintData.remarks || null

            })
            .select(`
    *,
    departments(department_name),
    complaint_categories(category_name)
`)
            .single();

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }

    async getAllComplaints() {

        console.log("Testing complaints table...");

        const { data, error } = await supabase
            .from("complaints")
            .select(`
        *,
        employees!complaints_employee_id_fkey (
            id,
            employee_code,
            full_name
        ),
        departments!complaints_department_id_fkey (
            id,
            department_name
        ),
        complaint_categories!complaints_category_id_fkey (
            id,
            category_name
        ),
        assigned_employee:employees!complaints_assigned_to_fkey (
            id,
            full_name,
            employee_code
        )
    `)
            .order("created_at", { ascending: false });


        console.log("DATA:", data);
        console.log("ERROR:", error);

        if (error) {
            throw error;
        }

        return {
            complaints: data,
            total: data.length,
            page: 1,
            limit: 10,
            totalPages: 1
        };
    }

    async getComplaintById(id) {
        const { data, error } = await supabase
            .from("complaints")
            .select(`
            id,
            complaint_number,
            title,
            description,
            priority,
            status,
            remarks,
            attachment_url,
            created_at,
            updated_at,

            employees!complaints_employee_id_fkey(
                id,
                full_name,
                employee_code
            ),

            departments(
                id,
                department_name
            ),

            complaint_categories(
                id,
                category_name
            ),

            assigned_employee:employees!complaints_assigned_to_fkey(
                id,
                full_name,
                employee_code
            )
        `)
            .eq("id", id)
            .single();

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }

    // Update Complaint
    async updateComplaint(id, complaintData) {

        const { data: complaint } = await supabase
            .from("complaints")
            .select("id")
            .eq("id", id)
            .maybeSingle();

        if (!complaint) {
            throw new Error("Complaint not found");
        }

        const { data, error } = await supabase
            .from("complaints")
            .update({

                title: complaintData.title,

                description: complaintData.description,

                department_id: complaintData.departmentId,

                category_id: complaintData.categoryId,

                priority: complaintData.priority,

                attachment_url:
                    complaintData.attachmentUrl || null,

                remarks:
                    complaintData.remarks || null,

                updated_at: new Date().toISOString()

            })
            .eq("id", id)
            .select(`
            *,
            departments(department_name),
            complaint_categories(category_name)
        `)
            .single();

        if (error) {
            throw new Error(error.message);
        }

        return data;

    }

    // Delete Complaint
    async deleteComplaint(id) {

        const { data: complaint } = await supabase
            .from("complaints")
            .select("id")
            .eq("id", id)
            .maybeSingle();

        if (!complaint) {
            throw new Error("Complaint not found");
        }

        const { error } = await supabase
            .from("complaints")
            .delete()
            .eq("id", id);

        if (error) {
            throw new Error(error.message);
        }

        return {
            message: "Complaint deleted successfully"
        };

    }

    async assignComplaint(id, assignedTo) {

        console.log("========== ASSIGN ==========");
        console.log("Complaint ID :", id);
        console.log("Assigned To  :", assignedTo);

        const { data, error } = await supabase
            .from("complaints")
            .update({
                assigned_to: assignedTo,
                status: "ASSIGNED",
                updated_at: new Date().toISOString()
            })
            .eq("id", id)
            .select();

        console.log("Returned Data :", data);
        console.log("Returned Error:", error);

        if (error) {
            throw error;
        }

        return data;
    }

    async updateComplaintStatus(
        id,
        status,
        remarks
    ) {

        const updateData = {
            status,
            updated_at: new Date().toISOString(),
            remarks: remarks || null
        };

        if (status === "RESOLVED") {
            updateData.closed_at = new Date().toISOString();
        } else {
            updateData.closed_at = null;
        }

        const { data, error } = await supabase
            .from("complaints")
            .update(updateData)
            .eq("id", id)
            .select()
            .single();

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }

    async getMyComplaints(employeeId) {

        const { data, error } = await supabase
            .from("complaints")
            .select(`
            id,
            complaint_number,
            title,
            description,
            priority,
            status,
            created_at,
            updated_at,
            departments(department_name),
            complaint_categories(category_name)
        `)
            .eq("employee_id", employeeId)
            .order("created_at", {
                ascending: false
            });

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }


    async getAssignedComplaints(employeeId) {

        const { data, error } = await supabase
            .from("complaints")
            .select(`
            id,
            complaint_number,
            title,
            description,
            priority,
            status,
            created_at,
            updated_at,
            employees!complaints_employee_id_fkey(
                full_name
            ),
            departments(
                department_name
            ),
            complaint_categories(
                category_name
            )
        `)
            .eq("assigned_to", employeeId)
            .order("created_at", {
                ascending: false
            });

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }

    async getComplaintStats() {

        const { data, error } = await supabase
            .from("complaints")
            .select("status");

        if (error) {
            throw new Error(error.message);
        }

        const stats = {
            total: data.length,
            pending: 0,
            assigned: 0,
            inProgress: 0,
            resolved: 0,
            rejected: 0
        };

        data.forEach((complaint) => {

            switch (complaint.status) {

                case "PENDING":
                    stats.pending++;
                    break;

                case "ASSIGNED":
                    stats.assigned++;
                    break;

                case "IN_PROGRESS":
                    stats.inProgress++;
                    break;

                case "RESOLVED":
                    stats.resolved++;
                    break;

                case "REJECTED":
                    stats.rejected++;
                    break;

            }

        });

        return stats;
    }

    async getPriorityStats() {

        const { data, error } = await supabase
            .from("complaints")
            .select("priority");

        if (error) {
            throw new Error(error.message);
        }

        const stats = {
            LOW: 0,
            MEDIUM: 0,
            HIGH: 0,
            CRITICAL: 0
        };

        data.forEach((complaint) => {
            stats[complaint.priority]++;
        });

        return stats;
    }

    async getDepartmentStats() {

        const { data, error } = await supabase
            .from("complaints")
            .select(`
            department_id,
            departments!complaints_department_id_fkey(
                department_name
            )
        `);

        if (error) {
            throw new Error(error.message);
        }

        const stats = {};

        data.forEach((complaint) => {

            const department =
                complaint.departments.department_name;

            if (!stats[department]) {
                stats[department] = 0;
            }

            stats[department]++;

        });

        return stats;

    }

    async getMonthlyStats() {

        const { data, error } = await supabase
            .from("complaints")
            .select("created_at");

        if (error) {
            throw new Error(error.message);
        }

        const months = {
            Jan: 0,
            Feb: 0,
            Mar: 0,
            Apr: 0,
            May: 0,
            Jun: 0,
            Jul: 0,
            Aug: 0,
            Sep: 0,
            Oct: 0,
            Nov: 0,
            Dec: 0
        };

        data.forEach((complaint) => {

            const month = new Date(complaint.created_at)
                .toLocaleString("en-US", {
                    month: "short"
                });

            months[month]++;

        });

        return months;

    }

    async getRecentComplaints() {

        const { data, error } = await supabase
            .from("complaints")
            .select(`
            id,
            complaint_number,
            title,
            priority,
            status,
            created_at,
            employees!complaints_employee_id_fkey(full_name),
            departments(department_name)
        `)
            .order("created_at", {
                ascending: false
            })
            .limit(5);

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }


}

module.exports = new ComplaintService();