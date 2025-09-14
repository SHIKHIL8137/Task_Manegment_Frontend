import { User } from "lucide-react";
import Button from "./Button";
import Input from "./Input";
import LoadingSpinner from "./LoadingSpinner";
import Card from "./Card";
import type { RegisterProps } from "../interfaces/data.interfaces";
import { useRef, useState, useCallback } from "react";
import { register, sendOtp, verifyOtp, checkUsername } from "../api/Api";
import { toast } from "sonner";
import debounce from "lodash/debounce";
import Navbar from "./NavBar";
import {
  validateEmail,
  validateName,
  validatePassword,
} from "../utils/validator";

const Register: React.FC<RegisterProps> = ({
  onRegister,
  onSwitchToLogin,
  goToLanding,
}) => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [otp, setOtp] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [isNameAvailable, setIsNameAvailable] = useState<boolean | null>(null);

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");


  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(false);

  const emailRef: any = useRef(null);
  const otpRef: any = useRef(null);
  const passwordRef: any = useRef<HTMLInputElement>(null);

  const checkNameAvailability = async (value: string) => {
    if (!value.trim()) {
      setIsNameAvailable(null);
      return;
    }
    try {
      const res = await checkUsername({ name: value.trim() });
      if (!res.data?.exist) {
        setIsNameAvailable(true);
      } else {
        setIsNameAvailable(false);
      }
    } catch (err: any) {
      setIsNameAvailable(null);
      console.error(err);
    }
  };

  const debouncedCheckName = useCallback(
    debounce(checkNameAvailability, 500),
    []
  );

  const handleSendOtp = async () => {
    setError("");
    const trimmedEmail = email.trim();
    const trimmedName = name.trim();

    const emailValidate = validateEmail(trimmedEmail);
    const nameValidate = validateName(trimmedName);

    if (nameValidate) return setError(nameValidate);
    if (emailValidate) return setError(emailValidate);

    try {
      setLoading(true);
      const result = await sendOtp({ email: trimmedEmail });
      if (result.data?.status) {
        toast.success("OTP sent to your email");
        setIsOtpSent(true);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };


  const handleVerifyOtp = async () => {
    setError("");
    try {
      setLoading(true);
      const result = await verifyOtp({ email, otp });
      if (result.data?.status) {
        toast.success("OTP verified successfully");
        setIsOtpVerified(true);
      } else {
        setError("Invalid OTP");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };


  const handleSubmit = async () => {
    setError("");

    const trimmedPassword = password.trim();
    const passwordValidate = validatePassword(trimmedPassword);

    if (passwordValidate) return setError(passwordValidate);
    if (password !== confirmPassword) return setError("Passwords do not match");

    setLoading(true);
    try {
      const result = await register({
        name,
        email,
        password,
        role: "user",
        otp,
      });
      if (result.data?.status) {
        onRegister();
        toast.success(result.data?.message);
        setName("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        setOtp("");
        setIsOtpSent(false);
        setIsOtpVerified(false);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const debouncedSubmit = useCallback(debounce(handleSubmit, 300), [
    name,
    email,
    password,
    confirmPassword,
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-sky-50 to-white">
      <Navbar onNavigateToHome={goToLanding} />
      <div className="flex-grow flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <Card className="w-full max-w-md p-6 sm:p-8 shadow-xl">
          <div className="text-center mb-8">
            <div className="mx-auto w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mb-4">
              <User className="w-8 h-8 text-sky-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Create Account</h1>
            <p className="text-gray-600 mt-2">Sign up to get started</p>
          </div>

          {/* Step 1: Name + Email */}
          <Input
            label="Full Name"
            type="text"
            value={name}
            className="mb-0"
            onChange={(e) => {
              setName(e.target.value);
              setError("");
              debouncedCheckName(e.target.value);
            }}
            disabled={isOtpVerified}
            placeholder="Enter your full name"
            error={
              isNameAvailable === false ? "Username already taken" : undefined
            }
            success={
              isNameAvailable === true ? "Username available" : undefined
            }
            required
          />

          <div className="flex items-center gap-3 ">
            <div className="flex-1">
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => (setEmail(e.target.value), setError(""))}
                disabled={isOtpVerified}
                placeholder="Enter your email"
                ref={emailRef}
                required
              />
            </div>
            {!isOtpSent && (
              <Button
                className="flex-shrink-0 h-11 px-4 mt-3"
                onClick={handleSendOtp}
                disabled={loading}
              >
                {loading ? <LoadingSpinner /> : "Verify Email"}
              </Button>
            )}
          </div>

          {isOtpSent && !isOtpVerified && (
            <div className="flex items-center gap-3 ">
              <div className="flex-1">
                <Input
                  label="Enter OTP"
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter OTP"
                  ref={otpRef}
                  required
                />
              </div>
              <Button
                className="flex-shrink-0 h-11 px-4 mt-3"
                onClick={handleVerifyOtp}
                disabled={loading}
              >
                {loading ? <LoadingSpinner /> : "Verify OTP"}
              </Button>
            </div>
          )}

          {isOtpVerified && (
            <>
              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => (setPassword(e.target.value), setError(""))}
                placeholder="Create a password"
                ref={passwordRef}
                required
              />

              <Input
                label="Confirm Password"
                type="password"
                value={confirmPassword}
                onChange={(e) => (
                  setConfirmPassword(e.target.value), setError("")
                )}
                onKeyDown={(e) => e.key === "Enter" && debouncedSubmit()}
                placeholder="Confirm your password"
                required
              />

              <div className="text-sm text-gray-500 mt-2 ml-1 mb-5">
                Password must include:
                <ul className="list-disc list-inside ml-2">
                  <li>At least 8 characters</li>
                  <li>One uppercase letter (A-Z)</li>
                  <li>One lowercase letter (a-z)</li>
                  <li>One number (0-9)</li>
                  <li>One special character (!@#$...)</li>
                </ul>
              </div>

              <Button
                onClick={debouncedSubmit}
                disabled={loading}
                className={`w-full mb-4 ${
                  loading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {loading ? <LoadingSpinner /> : "Create Account"}
              </Button>
            </>
          )}

          {error && (
            <div
              role="alert"
              className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm"
            >
              {error}
            </div>
          )}

          <div className="text-center">
            <p className="text-gray-600">
              Already have an account?{" "}
              <button
                onClick={onSwitchToLogin}
                className="text-sky-600 hover:text-sky-700 font-medium"
              >
                Sign in
              </button>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Register;
