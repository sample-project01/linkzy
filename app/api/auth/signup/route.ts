import { prismaClient } from "@/prisma/client";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";



export async function POST(req:NextRequest){

    try {

         const data = await req.json()

    const{userName,fullName,password}= data

    if(!userName || !fullName  || !password){
        return NextResponse.json({
            success:false,
            msg:"fill all credentials"
        })
    }
    const existUser=await prismaClient.user.findUnique({
        where:{
            userName
        }
    })

    if(existUser){
        return NextResponse.json({
        success:false,
        msg:"user already existed"
    })
    }

    const hashedPass= await bcrypt.hash(password,10)

    const newUser= await prismaClient.user.create({
        data:{
            userName,
            fullName,
            password:hashedPass
        }
    })

    
    return NextResponse.json({
        success:true,
        userId:newUser
    })
        
    } catch (error) {
        return NextResponse.json({
            success:false,
            msg:error?.message
        })
        
    }
   
}