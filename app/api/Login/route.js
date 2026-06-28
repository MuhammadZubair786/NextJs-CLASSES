import ConnectDb from "@/app/lib/db";
import User from "@/app/models/user";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'

export async function POST(request) {
    try {
        const { email, password } = await request.json()

        if (!email || !password) {
            return NextResponse.json({
                message: "Enter Email & Password"
            })
        }

        await ConnectDb()
        var userEmail = await User.findOne({ email })
        console.log(userEmail)
        if (userEmail) {
            var comparePassword = await bcrypt.compare(password, userEmail.password)
            console.log(comparePassword)
            if (comparePassword) {
                const JWT_SECRET = process.env.JWT_SECRET

                var userToken =  jwt.sign({data:userEmail }, JWT_SECRET, { expiresIn: '7d' })
                return NextResponse.json({
                    message: "email OR PASSWORD CORRECT get",
                    data: userEmail,
                    token :userToken
                })

            }
            else {
                return NextResponse.json({
                    message: "invalid email & password"
                })
            }


        }
        else {
            return NextResponse.json({
                message: "invalid data"
            })
        }




    }
    catch (e) {
        console.log(e)
        return NextResponse.json({
            message: "invalid"
        })
    }
}