import { SignIn } from "@clerk/clerk-react";

const SignInPage = () => {
  return (
    <div className=" min-h-screen flex justify-center items-center">
      <SignIn fallbackRedirectUrl={"/redirect"} />
    </div>
  );
};

export default SignInPage;
