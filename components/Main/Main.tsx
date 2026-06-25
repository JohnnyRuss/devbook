import { signOut } from "@/lib/actions/auth.actions";
import { JwtPayload } from "@supabase/supabase-js";
import Link from "next/link";

type MainT = {
  claims?: JwtPayload;
};

const Main: React.FC<MainT> = ({ claims }) => {
  return (
    <div className="flex-1 flex flex-col">
      <main className="flex-1 flex w-full justify-center items-center">
        {claims?.sub ? (
          <button
            className="bg-red-500 text-white py-3 rounded-lg px-12"
            onClick={signOut}
          >
            გასვლა
          </button>
        ) : (
          <Link
            href={"/auth/login"}
            className="bg-blue-500 text-white py-3 rounded-lg px-12"
          >
            შესვლა
          </Link>
        )}
      </main>
    </div>
  );
};

export default Main;
