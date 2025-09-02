import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase/config";
import Alert from "../components/Alert";

export const useResetPassword = () => {
  const resetPassword = async (email) => {
    try {
      await sendPasswordResetEmail(auth, email, {
        url: "https://reverse-5.vercel.app",
      });
      console.log("Success: Password reset email sent");
    } catch (err) {
      console.log(err.message);
    }
  };

  return { resetPassword };
};
