import { useNavigate } from "react-router-dom";
import MobileContainer from "../components/MobileContainer";
import Button from "../components/Button";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <MobileContainer>
      <div className="flex-grow flex flex-col justify-end px-6 pb-10">
        <div>
          <h1 className="text-[28px] font-bold text-[#1D2226] leading-9">
            Welcome to PopX
          </h1>

          <p className="text-[#74777B] mt-2 text-[16px] leading-6">
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3">
          <Button
            variant="primary"
            onClick={() => navigate("/register")}
          >
            Create Account
          </Button>

          <Button
            variant="secondary"
            onClick={() => navigate("/login")}
          >
            Already Registered? Login
          </Button>
        </div>
      </div>
    </MobileContainer>
  );
};

export default Welcome;