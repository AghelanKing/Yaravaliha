import { FaRegUser } from "react-icons/fa6";
import NavLinks from "./NavLinks";
import ProfileEdit from "./ProfileEdit";
import SignoutButton from "../SignoutButton";

function SideNavContent({
  firstName,
  lastName,
  phoneNumber,
  isAdmin,
}: {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  isAdmin: boolean;
}) {
  return (
    <div>
      <div className="flex flex-col items-center gap-2 px-3 py-4 text-sm font-bold text-primary">
        <div className="flex items-center gap-x-3">
          <FaRegUser className="size-12 rounded-lg bg-secondary p-2" />

          {isAdmin && (
            <span className="rounded-full bg-violet-200 px-3 py-1 text-violet-600">
              مدیر
            </span>
          )}
        </div>

        <span className="max-w-full truncate text-xl font-semibold">
          {`${firstName} ${lastName}`}
        </span>

        <span className="max-w-full truncate text-lg font-semibold text-foreground">
          {`0${phoneNumber.slice(2)}`}
        </span>
      </div>

      <NavLinks isAdmin={isAdmin} />

      <div className="mt-7 flex flex-col gap-2">
        <ProfileEdit firstName={firstName} lastName={lastName} />
        <SignoutButton className="justify-center" />
      </div>
    </div>
  );
}

export default SideNavContent;
