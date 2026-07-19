import "./AuthLayout.css";

const AuthLayout = ({ children }) => {

    return (

        <div className="auth-layout">

            <div className="auth-left">

                <div className="overlay">

                    <div>

                        <h1>APDCL Connect</h1>

                        <p>

                            Assam Power Distribution Company Limited

                        </p>

                        <span>

                            Enterprise Employee Management &
                            Complaint Management System

                        </span>

                    </div>

                </div>

            </div>

            <div className="auth-right">

                {children}

            </div>

        </div>

    );

};

export default AuthLayout;