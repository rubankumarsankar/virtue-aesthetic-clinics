import Image from "next/image";

export default function ClinicInterior({ waiting = false }: { waiting?: boolean }) {
  return (
    <Image
      className={waiting ? "vc-interior vc-lounge" : "vc-interior"}
      src={waiting ? "/images/about/waiting-room-art.webp" : "/images/about/reception-art.webp"}
      alt={waiting ? "Illustration of the clinic waiting area" : "Illustration of the Virtue reception desk"}
      width={waiting ? 1600 : 2022}
      height={waiting ? 900 : 778}
      loading={waiting ? "lazy" : "eager"}
      fetchPriority={waiting ? undefined : "high"}
      unoptimized
    />
  );
}
