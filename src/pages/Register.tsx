import { useState } from "react";
import { useNavigate } from "react-router-dom";

import MobileContainer from "../components/MobileContainer";
import InputField from "../components/InputField";
import Button from "../components/Button";

const Register = () => {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [isAgency, setIsAgency] = useState<"Yes" | "No">("Yes");

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    }

    if (!phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone Number is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    // Pass all input fields directly to the Profile page using Router state
    navigate("/profile", {
      state: {
        user: {
          fullName,
          phoneNumber,
          email,
          password,
          companyName,
          isAgency,
        },
      },
    });
  };

  return (
    <MobileContainer>
      <div className="flex-1 flex flex-col justify-between px-6 pt-10 pb-8">
        <div>
          <h1 className="text-[28px] font-bold text-[#1D2226] leading-9">
            Create your
            <br />
            PopX account
          </h1>

          <div className="mt-8 space-y-6">
            <InputField
              label="Full Name"
              required
              value={fullName}
              placeholder="Enter full name"
              error={errors.fullName}
              onChange={(e) => setFullName(e.target.value)}
            />

            <InputField
              label="Phone number"
              required
              value={phoneNumber}
              placeholder="Enter phone number"
              error={errors.phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
            />

            <InputField
              label="Email address"
              required
              value={email}
              placeholder="Enter email address"
              error={errors.email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <InputField
              label="Password"
              required
              type="password"
              value={password}
              placeholder="Enter password"
              error={errors.password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <InputField
              label="Company name"
              value={companyName}
              placeholder="Enter company name"
              onChange={(e) => setCompanyName(e.target.value)}
            />

            {/* Custom Radio Button Section */}
            <div className="space-y-3">
              <p className="text-[14px] text-[#1D2226] font-medium">
                Are you an Agency? <span className="text-[#FF5A5A]">*</span>
              </p>

              <div className="flex gap-8">
                <label className="flex items-center gap-2.5 cursor-pointer text-[14px] font-normal text-[#1D2226] select-none">
                  <div className="relative flex items-center justify-center">
                    <input
                      type="radio"
                      name="isAgency"
                      checked={isAgency === "Yes"}
                      onChange={() => setIsAgency("Yes")}
                      className="sr-only"
                    />
                    <div
                      className={`
                        w-5
                        h-5
                        rounded-full
                        border-2
                        flex
                        items-center
                        justify-center
                        transition-colors
                        ${
                          isAgency === "Yes"
                            ? "border-[#6C25FF]"
                            : "border-[#CBCBCB]"
                        }
                      `}
                    >
                      {isAgency === "Yes" && (
                        <div className="w-2.5 h-2.5 rounded-full bg-[#6C25FF]"></div>
                      )}
                    </div>
                  </div>
                  <span>Yes</span>
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer text-[14px] font-normal text-[#1D2226] select-none">
                  <div className="relative flex items-center justify-center">
                    <input
                      type="radio"
                      name="isAgency"
                      checked={isAgency === "No"}
                      onChange={() => setIsAgency("No")}
                      className="sr-only"
                    />
                    <div
                      className={`
                        w-5
                        h-5
                        rounded-full
                        border-2
                        flex
                        items-center
                        justify-center
                        transition-colors
                        ${
                          isAgency === "No"
                            ? "border-[#6C25FF]"
                            : "border-[#CBCBCB]"
                        }
                      `}
                    >
                      {isAgency === "No" && (
                        <div className="w-2.5 h-2.5 rounded-full bg-[#6C25FF]"></div>
                      )}
                    </div>
                  </div>
                  <span>No</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <Button
            variant="primary"
            onClick={handleSubmit}
          >
            Create Account
          </Button>
        </div>
      </div>
    </MobileContainer>
  );
};

export default Register;