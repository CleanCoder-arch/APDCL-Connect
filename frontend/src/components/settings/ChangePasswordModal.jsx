import { useState } from "react";
import { changePassword } from "../../api/auth.api";
import toast from "react-hot-toast";
import "./ChangePasswordModal.css";

const ChangePasswordModal = ({ open, onClose }) => {
    const [form, setForm] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [loading, setLoading] = useState(false);

    if (!open) return null;

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            form.newPassword !==
            form.confirmPassword
        ) {
            toast.error("Passwords do not match");
            return;
        }

        try {
            setLoading(true);

            await changePassword({
                currentPassword:
                    form.currentPassword,
                newPassword:
                    form.newPassword,
            });

            toast.success(
                "Password changed successfully"
            );

            setForm({
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
            });

            onClose();
        } catch (err) {
            toast.error(
                err.response?.data?.message ||
                    "Unable to change password"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal">

                <h2>Change Password</h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="password"
                        name="currentPassword"
                        placeholder="Current Password"
                        value={form.currentPassword}
                        onChange={handleChange}
                    />

                    <input
                        type="password"
                        name="newPassword"
                        placeholder="New Password"
                        value={form.newPassword}
                        onChange={handleChange}
                    />

                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                    />

                    <div
                        style={{
                            display: "flex",
                            justifyContent: "flex-end",
                            gap: 10,
                            marginTop: 20,
                        }}
                    >
                        <button
                            type="button"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                        >
                            {loading
                                ? "Updating..."
                                : "Update Password"}
                        </button>
                    </div>
                </form>

            </div>
        </div>
    );
};

export default ChangePasswordModal;