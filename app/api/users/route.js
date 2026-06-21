import { NextResponse } from "next/server";

const user = [
    {
        "name": "ali",
        "email": "abc@gmail.com"
    },
    {
        "name": "ali1",
        "email": "abc@gmail.com"
    },
    {
        "name": "ali2",
        "email": "abc@gmail.com"
    },
    {
        "name": "ali3",
        "email": "abc@gmail.com"
    }
]


export async function GET() {
    return NextResponse.json({
        success: true,
        message: "Fetch All Users",
        data: user
    })
}

export async function POST(request) {
    const body = await request.json()
    const { email, name } = body
    user.unshift({
        email, name
    })

    return NextResponse.json({
        success: true,
        message: "Fetch All Users",
        data: user
    })

}


// Crud=>
// get
// put,
// post
// delete