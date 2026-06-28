import { NextResponse } from "next/server"
import jwt from 'jsonwebtoken'

export async function POST(request) {
    try {
        var token = request.headers.get('authorization').split(" ")[1]

        const JWT_SECRET = process.env.JWT_SECRET

        var { title, description } = await request.json()


        var checkToken = jwt.verify(token, JWT_SECRET, function (err, decode) {
            if (err) {
                return NextResponse.json({
                    message: "invaid token"
                })
            }
            else{
                console.log(decode)
                return decode
            }

        })



        return NextResponse.json({
            data: {
                title, description, checkToken
            },
            message: "get api"
        })





    }
    catch (e) {

    }
}