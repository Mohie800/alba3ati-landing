import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JoinRoomClient from "./JoinRoomClient";

type Props = {
  params: Promise<{ roomId: string }>;
};

const ROOM_ID_REGEX = /^[a-z0-9]{7}$/i;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { roomId } = await params;
  if (!ROOM_ID_REGEX.test(roomId)) {
    return { title: "رابط غير صالح — البعاتي", robots: { index: false, follow: false } };
  }
  return {
    title: "انضم للغرفة — البعاتي",
    description: "صاحبك عازمك على لعبة البعاتي. افتح الرابط وادخل الغرفة.",
    // Room-invite links are ephemeral and user-specific — keep them out of the index.
    robots: { index: false, follow: false },
    openGraph: {
      title: "صاحبك عازمك على لعبة البعاتي",
      description: "افتح الرابط وادخل الغرفة. ما عندك التطبيق؟ حمّلو مجاناً من Google Play.",
      locale: "ar",
      type: "website",
      images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "صاحبك عازمك على لعبة البعاتي",
      images: ["/opengraph-image.jpg"],
    },
  };
}

export default async function JoinRoomPage({ params }: Props) {
  const { roomId } = await params;
  if (!ROOM_ID_REGEX.test(roomId)) {
    notFound();
  }
  return <JoinRoomClient roomId={roomId} />;
}
