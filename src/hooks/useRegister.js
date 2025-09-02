import { useCallback, useState } from "react";
import { auth } from "../firebase/config";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useDispatch } from "react-redux";
import { login } from "../app/feature/userSlice";
import { db } from "../firebase/config";
import { doc, setDoc } from "firebase/firestore";

export const useRegister = () => {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();

  const register = useCallback(
    async (name, email, password) => {
      setError(null);
      try {
        setIsPending(true);
        const req = await createUserWithEmailAndPassword(auth, email, password);
        if (!req.user) throw new Error("Foydalanuvchi yaratib bo‘lmadi !!!");
        await updateProfile(req.user, { displayName: name });
        await setDoc(doc(db, "users", req.user.uid), {
          displayName: req.user.displayName,
          photoURL:
            "https://api.dicebear.com/9.x/adventurer-neutral/svg?seed=" +
            req.user.uid +
            "&flip=true&scale=70&radius=50&backgroundColor=ffdfbf,ffd5dc,f2d3b1,ecad80,d1d4f9,c0aede,b6e3f4,9e5622,763900&backgroundRotation=30,-360,-350,-340,-330,-320,-300,-310,-290,-280,-270&mouth=variant30,variant29,variant27,variant28,variant26,variant25,variant24,variant23,variant22,variant21,variant20,variant19,variant18,variant17,variant16,variant15,variant14,variant13,variant12,variant11,variant10,variant09,variant08,variant07,variant06,variant05,variant04,variant03,variant02,variant01",
          uid: req.user.uid,
          online: true,
          email: email,
        });
        dispatch(login(req.user));
        console.log("Yaratildi:", req.user);
      } catch (err) {
        let message;
        switch (err.code) {
          case "auth/email-already-in-use":
            message = "❌ Bu email allaqachon ro‘yxatdan o‘tgan !!!";
            break;
          case "auth/too-many-requests":
            message = "⏳ Juda ko‘p urinish qilindi. Keyinroq urinib ko‘ring.";
            break;
          case "auth/invalid-email":
            message = "📧 Email formati noto‘g‘ri !!!";
            break;
          case "auth/weak-password":
            message = "🔑 Parol juda oddiy. Kuchliroq parol tanlang.";
            break;
          default:
            message = "❗️Xatolik yuz berdi. Qayta urinib ko‘ring.";
        }
        setError(message);
        console.log(message, err.code, err.message);
      } finally {
        setIsPending(false);
      }
    },
    [dispatch]
  );

  return { register, isPending, error };
};
