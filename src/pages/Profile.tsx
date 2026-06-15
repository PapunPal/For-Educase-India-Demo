import { useLocation, useNavigate } from "react-router-dom";
import MobileContainer from "../components/MobileContainer.jsx";
import Button from "../components/Button.jsx";

const Profile = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Extract user from router state, or fallback to default mockup values
  const user = location.state?.user || {
    fullName: "Papun Pal",
    email: "papun@popx.com",
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <MobileContainer>
      <div className="flex-1 flex flex-col bg-[#F7F8F9] min-h-0">
        {/* Header */}
        <div className="bg-white h-[64px] flex items-center px-6 border-b border-[#ECEFF1] shrink-0">
          <h1 className="text-[18px] font-semibold text-[#1D2226]">
            Account Settings
          </h1>
        </div>

        {/* Profile Content */}
        <div className="px-6 pt-7 pb-6 shrink-0">
          <div className="flex items-center gap-5">
            <div className="relative">
              <img
                src="data:image/jpeg;base64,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"
                alt="Papun Pal"
                className="w-[76px] h-[76px] rounded-full object-cover"
              />
              <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-[#6C25FF] flex items-center justify-center border-2 border-[#F7F8F9] shadow-sm">
                <svg
                  className="w-3.5 h-3.5 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z"
                  />
                </svg>
              </div>
            </div>

            <div className="space-y-0.5">
              <h2 className="text-[17px] font-semibold text-[#1D2226]">
                {user.fullName || "Papun Pal"}
              </h2>
              <p className="text-[13px] text-[#74777B]">
                {user.email || "Papun@Gmail.Com"}
              </p>
            </div>
          </div>

          <p className="mt-6 text-[14px] leading-6 text-[#74777B]">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
            Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
            Erat, Sed Diam
          </p>
        </div>

        <div className="border-t border-dashed border-[#CBCBCB] mx-6"></div>

        {/* Logout Action Area */}
        <div className="flex-1 flex flex-col justify-end px-6 pb-8">
          <Button variant="secondary" onClick={handleLogout}>
            Logout / Exit
          </Button>
        </div>
      </div>
    </MobileContainer>
  );
};

export default Profile;
