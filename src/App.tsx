import { useState } from "react";
import Input from "./ui/Input";
import toast, { Toaster } from "react-hot-toast";
const App = () => {
  const [inputPassword, setInputPassword] = useState<string>("");
  const [copyStatus, setcopyStatus] = useState(false);
  const charsArray = [
    ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ", // uppercase
    ..."abcdefghijklmnopqrstuvwxyz", // lowercase
    ..."0123456789", // numbers
    ..."!@#$%^&*()-_=+[]{}|;:,.<>?/", // special characters
    ..."ابتثجحخدذرزسشصضطظعغفقكلمنهوي",
    ..."アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン",// Japanese Katakana characters
    ..."あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん",// Japanese Hiragana characters
  ];
  const copyHandler = (_) =>{
     if(copyStatus){
       navigator.clipboard.writeText(inputPassword)
       toast.success("Copied")
      }
      else toast.error("generate a password before press copy");
      }
  const generator = () => {
    let password = "";
    charsArray.map(() => {
      const random = Math.floor(Math.random() * charsArray.length);
      if (password.length <= 15) {
        password += charsArray[random];
      }
    });
    setInputPassword(password);
    setcopyStatus(true);
  };

  return (
    <div className="bg-white space-y-4 text-black p-3 px-5 rounded-md shadow-md">
      <p className="text-2xl font-semibold">generate your password</p>
      <form action="" className="flex flex-col gap-3 mt-4">
        <label htmlFor="pass" className="text-gray-500 text-lg font-mono">
          your password
        </label>
        <Input disabled value={inputPassword}></Input>
      </form>
      <div className="flex items-center justify-center mt-4 space-x-3">
        <button
          onClick={generator}
          className="bg-blue-500 text-white px-4 w-full py-2 rounded-lg hover:bg-blue-600 transition duration-200"
        >
          { inputPassword.length? "Regenerate":"Generate"}
        </button>
        <button
          onClick={copyHandler}
          className="bg-gray-300 text-black px-4 w-full py-2 rounded-lg hover:bg-gray-400 transition duration-200"
        >
          Copy
        </button>
      </div>
      <Toaster />
    </div>
  );
};

export default App;
