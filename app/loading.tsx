import LoadingSpinner from "@/components/MYUI/LoadingSpinner";

export default async function Page() {
  return (
    <div>
      <LoadingSpinner size="lg" fullScreen={true} />
    </div>
  );
}
