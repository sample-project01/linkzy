import { NextRequest, NextResponse } from "next/server";
import {prismaClient} from "@/prisma/client"
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

export async function POST(req:NextRequest){
    const session = await getServerSession(authOptions)
    const {url,shortenUrl} = await req.json()
    const newUrl= await prismaClient.link.create({
        data:{
            url,
            shortenUrl,
             userId:Number(session?.user?.id)

        }
    })

    return NextResponse.json({
        success:true,
        shortedUrl:newUrl.shortenUrl
    })

}
