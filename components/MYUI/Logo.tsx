import Image from "next/image";
import Link from "next/link";

function Logo({
  width = 70,
  height = 60,
}: {
  width?: number;
  height?: number;
}) {
  return (
    <Link href={"/"}>
      <Image
        src={"/main-logo.png"}
        alt="Yaravaliha Logo"
        width={width}
        height={height}
      />
    </Link>
  );
}

export default Logo;
