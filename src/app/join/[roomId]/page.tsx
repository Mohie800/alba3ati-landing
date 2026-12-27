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
    return { title: "الرابط ما صاح", robots: { index: false, follow: false } };
  }
  const title = `الغرفة ${roomId} مستنياك في البعاتي`;
  const description = "اضغط على الرابط وادخل الغرفة طوالي.";
  const image = { url: "/invite.jpg", width: 1200, height: 630 };
  return {
    title: `ادخل الغرفة ${roomId}`,
    description,
    // Room-invite links are ephemeral and user-specific — keep them out of the index.
    robots: { index: false, follow: false },
    openGraph: { title, description, siteName: "البعاتي", locale: "ar_SD", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function JoinRoomPage({ params }: Props) {
  const { roomId } = await params;
  if (!ROOM_ID_REGEX.test(roomId)) {
    notFound();
  }
  return <JoinRoomClient roomId={roomId} />;
}
