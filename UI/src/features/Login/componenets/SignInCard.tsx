// import SsoButton from "./SsoButton";
import { useNavigate } from "react-router-dom";
import { Image } from "../../../utility/Image";
import SecurityNote from "./SecurityNote";
import { useAppDispatch } from "../../../utility/hooks";
// import { setAuthenticated } from "../loginSlice";
import { ROUTES } from "../../../utility/constants/routes";


export default function SignInCard() {
 const navigate = useNavigate();
 const dispatch = useAppDispatch();
 
 const handleLogin = () => {
  localStorage.setItem("token", "dev-token"); // placeholder only
  // dispatch(setAuthenticated(true));
  navigate(ROUTES.DASHBOARD, { replace: true });
};

  return (
    <section className="relative flex rounded-2xl lg:rounded-none lg:rounded-r-2xl bg-white py-8 pb-20 px-6 sm:px-10 lg:px-20 items-center justify-center lg:h-full min-h-0">
      <div className="flex flex-col  items-center justify-center">
        {/* welcome icon */}
        <div>
          <div className="bg-[#eff1f8] w-[70px] h-[70px] p-2 rounded-full flex items-center justify-center">
            <img
              src={Image.sheildIcon}
              alt="Shield Icon"
              className="w-[40px] h-[40px]"
            />
          </div>
        </div>

        {/* welcome text */}
        <div className="flex flex-col items-center mt-3">
          <h2 className="text-2xl font-semibold text-black">
            Welcome back to work
          </h2>
          <p className="mt-2 mb-8 text-center text-[#5B6680] font-normal text-sm">
            Sign in securely to access your team workplace
          </p>
        </div>

        {/* sso login button */}
        <div className="bg-[#3046E8] px-5 sm:px-10 py-5 flex flex-row items-center justify-center rounded-[12px] w-full cursor-pointer gap-4 sm:gap-8"  onClick={handleLogin}>
          <img
            src={Image.shieldCheck}
            alt="Shield Icon"
            className="w-[24px] h-[24px] object-contain"
          />

          <p className="text-sm sm:text-base font-Rubik font-medium">
            Continue with secure SSO
          </p>
          <img
            src={Image.rightArrow}
            alt="Shield Icon"
            className="w-[24px] h-[18px] object-contain"
          />
        </div>

        {/* divider */}
        <div className="flex items-center my-12 gap-3 w-full">
          <div className="flex-1 border-t border-slate-200" />
          <img
            src={Image.securitySheild}
            alt=""
            className="w-6 h-6 object-contain"
          />
          <div className="flex-1 border-t border-slate-200" />
        </div>

        {/* Enterprise-grade protection */}
        <SecurityNote />
      </div>

      {/* Bottom Help Text */}
      <div className="absolute inset-x-0 bottom-5 sm:bottom-8 text-center">
        <p className="text-xs text-black font-normal">
          Need help?
          <a
            href="/support"
            className="text-[#3046E8] hover:text-[#1f33c4] ml-1 hover:underline"
          >
            Contact IT Support
          </a>
        </p>
      </div>
    </section>
  );
}
