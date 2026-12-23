import Image from "next/image";

/** Clinic illustration: the wide reception banner, or the 16:9 waiting-area image further down the page. */
export default function ClinicInterior({ waiting = false }: { waiting?: boolean }) {
  return (
    <Image
      className={
        waiting
          ? "vc-interior vc-lounge mx-auto mt-0 block aspect-video h-auto w-full max-w-[936px] rounded-[28px] object-cover max-[640px]:rounded-[18px]"
          : "vc-interior mx-auto mt-8 block aspect-[2.6] h-auto w-full rounded-[32px] object-cover max-[640px]:rounded-[18px]"
      }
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
