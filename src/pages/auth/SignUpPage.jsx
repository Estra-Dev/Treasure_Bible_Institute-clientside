import { SignUp } from "@clerk/clerk-react";

const SignUpPage = () => {
  return (
    <div className=" min-h-screen flex justify-center items-center">
      <SignUp fallbackRedirectUrl={"/redirect"} />
    </div>
  );
};

export default SignUpPage;
