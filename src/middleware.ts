import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export default async function middleware(request:NextRequest){

   const token = await getToken({ req: request })
   const { pathname } = request.nextUrl


   if ((!token && pathname == '/Cart') || pathname == '/Orders') {
    return NextResponse.redirect( new URL('/Login' , request.url) )
   }
   
   if((token && pathname == '/Login') || pathname == '/Register') {
    return NextResponse.redirect( new URL('/' , request.url) )
   }

}

export const config = {
  matcher: ['/Cart', '/Orders', '/Login', '/Register']
}