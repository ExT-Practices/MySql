import { useState } from "react";
import axios from "axios";
import "./Auth.css";

function Auth() {
    const [mode, setMode] = useState("login");
    const [step, setStep] = useState("form");

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        otp: "",
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        try {
            const response = await axios.post(
                "http://localhost:5000/api/auth/register",
                {
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                }
            );

            setMessage(response.data.message);
            setStep("otp");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Registration failed"
            );
        }
    };

    const handleVerifyOTP = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        try {
            const response = await axios.post(
                "http://localhost:5000/api/auth/verify-otp",
                {
                    email: formData.email,
                    otp: formData.otp,
                }
            );

            setMessage(response.data.message);

            setTimeout(() => {
                setMode("login");
                setStep("form");
                setFormData({
                    name: "",
                    email: formData.email,
                    password: "",
                    otp: "",
                });
                setMessage("");
            }, 1000);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "OTP verification failed"
            );
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        try {
            const response = await axios.post(
                "http://localhost:5000/api/auth/login",
                {
                    email: formData.email,
                    password: formData.password,
                }
            );

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            setMessage("Login successful!");

            setTimeout(() => {
                window.location.href = "/";
            }, 800);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Login failed"
            );
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-card">

                <div className="auth-header">
                    <p className="auth-label">
                        MySQL Project
                    </p>

                    <h1>
                        {mode === "login"
                            ? "Welcome Back"
                            : step === "otp"
                                ? "Verify Email"
                                : "Create Account"}
                    </h1>

                    <p>
                        {mode === "login"
                            ? "Login to continue to your account."
                            : step === "otp"
                                ? "Enter the OTP sent to your email."
                                : "Create your account to get started."}
                    </p>
                </div>

                {message && (
                    <div className="auth-success">
                        {message}
                    </div>
                )}

                {error && (
                    <div className="auth-error">
                        {error}
                    </div>
                )}

                {/* REGISTER */}
                {mode === "register" && step === "form" && (
                    <form onSubmit={handleRegister}>

                        <div className="auth-field">
                            <label>Name</label>

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label>Email</label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label>Password</label>

                            <input
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="auth-button"
                        >
                            Register
                        </button>

                    </form>
                )}

                {/* OTP */}
                {mode === "register" && step === "otp" && (
                    <form onSubmit={handleVerifyOTP}>

                        <div className="auth-field">
                            <label>Email</label>

                            <input
                                type="email"
                                value={formData.email}
                                disabled
                            />
                        </div>

                        <div className="auth-field">
                            <label>Verification OTP</label>

                            <input
                                type="text"
                                name="otp"
                                placeholder="Enter 6-digit OTP"
                                value={formData.otp}
                                onChange={handleChange}
                                maxLength="6"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="auth-button"
                        >
                            Verify OTP
                        </button>

                    </form>
                )}

                {/* LOGIN */}
                {mode === "login" && (
                    <form onSubmit={handleLogin}>

                        <div className="auth-field">
                            <label>Email</label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label>Password</label>

                            <input
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="auth-button"
                        >
                            Login
                        </button>

                    </form>
                )}

                {/* Switch */}
                {mode === "login" ? (
                    <p className="auth-switch">
                        Don't have an account?{" "}
                        <button
                            type="button"
                            onClick={() => {
                                setMode("register");
                                setStep("form");
                                setMessage("");
                                setError("");
                            }}
                        >
                            Register
                        </button>
                    </p>
                ) : (
                    <p className="auth-switch">
                        Already have an account?{" "}
                        <button
                            type="button"
                            onClick={() => {
                                setMode("login");
                                setStep("form");
                                setMessage("");
                                setError("");
                            }}
                        >
                            Login
                        </button>
                    </p>
                )}

            </div>

        </div>
    );
}

export default Auth;