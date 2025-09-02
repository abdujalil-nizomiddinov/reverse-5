import React from "react";
import { useLogout } from "../hooks/useLogout";
import Loading from "../components/Loading";
import Alert from "../components/Alert";
import { useSelector } from "react-redux";
import { useCollection } from "../hooks/useCollection";

function Home() {
  const { _logout, isPending: lPending, error: lErr } = useLogout();
  const { user } = useSelector((state) => state.user);
  const {
    data: users,
    isPending: uPending,
    error: uErr,
  } = useCollection("users");

  return (
    <section className="min-w-[600px] min-h-[600px] w-auto h-auto overflow-auto">
      <h1 className="fixed !text-white top-5 left-10 text-3xl font-mono uppercase tracking-[6px] border-2 border-t-transparent border-l-transparent border-r-transparent px-4 p-1 flex items-center justify-center text-center pl-[22px]">
        Home
      </h1>

      <button
        onClick={_logout}
        disabled={lPending}
        className="fixed top-5 right-10 text-3xl cursor-pointer z-10 border-2 border-t-transparent border-l-transparent border-r-transparent px-4 p-1 !text-red-500 transition-all duration-300 hover:animate-pulse active:scale-90 disabled:opacity-50"
      >
        {lPending ? "Coming out..." : "Logout"}
      </button>

      <div className="text-[lime] flex-col relative h-[50vh] mt-20 w-full flex items-center uppercase justify-center font-mono text-[100px] tracking-[20px]">
        The end
        <p className="text-[32px] flex flex-col gap-4 items-center max-w-[700px] mr-[26px] truncate tracking-[5px] border-2 border-t-transparent border-l-transparent border-r-transparent px-4 p-1 pl-[22px] !text-yellow-500">
          <img
            src={
              "https://api.dicebear.com/9.x/adventurer-neutral/svg?seed=" +
                user?.uid +
                "&flip=true&scale=70&radius=50&backgroundColor=ffdfbf,ffd5dc,f2d3b1,ecad80,d1d4f9,c0aede,b6e3f4,9e5622,763900&backgroundRotation=30,-360,-350,-340,-330,-320,-300,-310,-290,-280,-270&mouth=variant30,variant29,variant27,variant28,variant26,variant25,variant24,variant23,variant22,variant21,variant20,variant19,variant18,variant17,variant16,variant15,variant14,variant13,variant12,variant11,variant10,variant09,variant08,variant07,variant06,variant05,variant04,variant03,variant02,variant01" ||
              "https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y"
            }
            alt="img"
            className="w-25 h-25 rounded-full"
          />
          {user?.displayName}
        </p>
      </div>

      {(lPending || uPending) && <Loading />}

      {lErr ||
        (uErr && (
          <Alert
            message={lErr || uErr}
            type="error"
            onClose={() => {
              null;
            }}
          />
        ))}

      {users && (
        <div className="relative flex max-[1042px]:flex-col gap-10 left-[50%] translate-x-[-50%] text-white text-sm font-mono w-full">
          <div className="mt-5 w-full">
            <p className="mb-2 font-semibold text-green-400">Online Users:</p>
            <table className="table-fixed w-full border border-gray-500 text-left text-sm text-white font-mono">
              <thead className="bg-gray-800">
                <tr>
                  <th className="border border-gray-500 min-w-10 w-[10%] px-3 py-2">
                    #
                  </th>
                  <th className="border border-gray-500 min-w-35 w-[30%] px-3 py-2">
                    Name
                  </th>
                  <th className="border border-gray-500 min-w-55 w-[40%] px-3 py-2">
                    Email
                  </th>
                  <th className="border border-gray-500 min-w-20 w-[20%] px-3 py-2">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {users
                  .filter((u) => u.online === true)
                  .map((u, i) => (
                    <tr key={u.id} className="hover:bg-gray-700">
                      <td className="border border-gray-500 px-3 py-2">
                        {i + 1}
                      </td>
                      <td className="border flex items-center gap-2 truncate border-gray-500 px-3 py-2">
                        <img
                          src={
                            u.photoURL ||
                            "https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y"
                          }
                          alt="img"
                          className="w-8 h-8 rounded-full"
                        />
                        {u.displayName || "Unknown"}
                      </td>
                      <td className="border truncate border-gray-500 px-3 py-2">
                        {u.email || "Unknown"}
                      </td>
                      <td className="border border-gray-500 px-3 py-2 text-green-400">
                        Online
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          {users.some((u) => u.online === false) && (
            <div className="mt-5 w-full">
              <p className="mb-2 font-semibold text-green-400">
                Offline Users:
              </p>
              <table className="table-fixed w-full border border-gray-500 text-left text-sm text-white font-mono">
                <thead className="bg-gray-800">
                  <tr>
                    <th className="border border-gray-500 min-w-10 w-[10%] px-3 py-2">
                      #
                    </th>
                    <th className="border border-gray-500 min-w-35 w-[30%] px-3 py-2">
                      Name
                    </th>
                    <th className="border border-gray-500 min-w-55 w-[40%] px-3 py-2">
                      Email
                    </th>
                    <th className="border border-gray-500 min-w-20 w-[20%] px-3 py-2">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {users
                    .filter((u) => u.online === false)
                    .map((u, i) => (
                      <tr key={u.id} className="hover:bg-gray-700">
                        <td className="border border-gray-500 px-3 py-2">
                          {i + 1}
                        </td>
                        <td className="border flex items-center gap-2 truncate border-gray-500 px-3 py-2">
                          <img
                            src={
                              u.photoURL ||
                              "https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y"
                            }
                            alt="img"
                            className="w-8 h-8 rounded-full"
                          />
                          {u.displayName || "Unknown"}
                        </td>
                        <td className="border truncate border-gray-500 px-3 py-2">
                          {u.email || "Unknown"}
                        </td>
                        <td className="border border-gray-500 px-3 py-2 text-green-400">
                          Offline
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default Home;
