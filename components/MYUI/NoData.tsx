import { ReactNode } from "react";
import { IconType } from "react-icons";

function NoData({
  Icon,
  message,
  className = "",
  title,
  children,
}: {
  Icon: IconType;
  title: string;
  message: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center p-3 ${className}`}
    >
      <Icon className="size-17 rounded-xl bg-muted p-4 text-primary" />

      <h2 className="mt-3 text-2xl font-bold">{title}</h2>

      <p className="mt-3 text-gray-500">{message}</p>

      {children}
    </div>
  );
}

export default NoData;
