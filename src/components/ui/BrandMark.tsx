import Image from "next/image";

export default function BrandMark({ className = "" }: { className?: string }) {
  return <Image src="/omnitech-mark.svg" alt="" width={44} height={44} className={className} aria-hidden="true" />;
}
