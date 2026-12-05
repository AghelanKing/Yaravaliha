import { getCurrentUserProfile } from "@/lib/data";
import { notFound } from "next/navigation";
import SideNavContent from "./SideNavContent";
import ProfileMobileMenu from "./ProfileMobileMenu";

export type NavLinks = {
  label: string;
  href: string;
  forAdmin: boolean;
};

async function SideNav() {
  const { user, profile } = await getCurrentUserProfile();

  if (!user || !profile) {
    notFound();
  }

  return (
    <>
      <ProfileMobileMenu
        firstName={profile.first_name}
        lastName={profile.last_name}
        phoneNumber={profile.phone_number}
        isAdmin={profile.is_admin}
      />

      <aside className="hidden h-115 w-[20%] shrink-0 rounded-xl border border-border p-2 lg:block">
        <SideNavContent
          firstName={profile.first_name}
          lastName={profile.last_name}
          phoneNumber={profile.phone_number}
          isAdmin={profile.is_admin}
        />
      </aside>
    </>
  );
}

export default SideNav;
