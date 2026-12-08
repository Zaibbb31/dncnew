import Image from "next/image";

export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
    >
      <Image
        src="/Loading.gif"
        alt="Loading DesignnCode Studio"
        width={200}
        height={200}
        unoptimized
        loading="eager"
        className="h-40 w-40 object-contain sm:h-[200px] sm:w-[200px]"
      />
    </div>
  );
}
