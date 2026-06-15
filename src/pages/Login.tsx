import { useState } from "react";
import { useNavigate } from "react-router-dom";

import MobileContainer from "../components/MobileContainer.jsx";
import InputField from "../components/InputField.jsx";
import Button from "../components/Button.jsx";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) return;

    // Pass the typed user data directly to the Profile page using Router state
    navigate("/profile", {
      state: {
        user: {
          fullName: "Papun Pal",
          email: email,
          phoneNumber: "9876543210",
          companyName: "PopX",
          isAgency: "No",
        },
      },
    });
  };

  const isFormFilled = email.trim() !== "" && password.trim() !== "";

  return (
    <MobileContainer>
      <div className="flex-1 flex flex-col justify-between px-6 pt-10 pb-8">
        <div>
          <h1 className="text-[28px] font-bold text-[#1D2226] leading-9">
            Signin to your
            <br />
            PopX account
          </h1>

          <p className="text-[#74777B] mt-2 text-[15px] leading-6">
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit,
          </p>

          <div className="mt-10 space-y-6">
            <InputField
              label="Email Address"
              value={email}
              placeholder="Enter email address"
              onChange={(e) => setEmail(e.target.value)}
            />

            <InputField
              label="Password"
              type="password"
              value={password}
              placeholder="Enter password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-8">
          <Button
            variant="primary"
            disabled={!isFormFilled}
            onClick={handleLogin}
          >
            Login
          </Button>
        </div>
      </div>
    </MobileContainer>
  );
};

export default Login;