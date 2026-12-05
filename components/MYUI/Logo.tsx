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
        src="/logo.png"
        alt="لوگوی یاراولی‌ها"
        width={width}
        height={height}
      />
    </Link>
  );
}

export default Logo;
