import { NextResponse } from "next/server";
import ConnectDb from "@/app/lib/db";
import User from '@/app/models/user'

export async function POST(request) {
    // try {
        const { email, password, name } = await request.json()

        if (!name || !email || !password) {
            return NextResponse.json({
                message: "Enter ALl Correct field",
                status:400
            })

        }
        console.log("test")
        await ConnectDb()

        let userCheck = await User.findOne({email:email})
        if(userCheck){
            return NextResponse.json({
                message:"email already exit",
                status:400
            })

        }
        
         await User.create({
            name,email,password

        })

        return NextResponse.json({
            message: "account create",
            data: {
                email, password,name
            }
        })

    // }
    // catch (e) {
    //     return NextResponse.error({
    //         message: "error",
    //         status:400
    //     })

    // }

}


