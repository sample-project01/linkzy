import { prismaClient } from "@/prisma/client";
import { redirect } from "next/navigation";
interface Props {
  params: { link: string };
}

async function findLink(link: string) {
  try {
    const newUrl = await prismaClient.link.findUnique({
      where: {
        shortenUrl: link
      }
    })
    if (!newUrl) return null
    return newUrl?.url

  } catch (error) {
    return null
  }

}

export default async function RedirectPage({ params }: Props) {


  const url = await findLink(params.link)
  if (url) {
    redirect(url);
  }
  return (
    <div>this shortner link is not created yet</div>
  )
}
