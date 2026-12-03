import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";

//Middleware = security guard standing before the pages.
////middelware function : a little checkpoint between the browser and the server:
export async function middleware(request){
       // const response = NextResponse.next() //Continue normally; don't redirect or block this request

       console.log('MIDDLEWARE RUNNING:', request.nextUrl.pathname)
       //connect supabse to the middleware
       let supabaseResponse = NextResponse.next({
              request, //"Okay, continue with the request and let the user go to the page they asked for."Create the response that will continue this request, and keep the current request with it.
       })

       const supabase = createServerClient( //Create a Supabase client that can work on the server.
              process.env.NEXT_PUBLIC_SUPABASE_URL,
              process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
              {
                     cookies:{
                            getAll(){
                                   return request.cookies.getAll()
                            },//if you need to read cookies get them from the request
                            setAll(cookiesToSet){
                                   cookiesToSet.forEach(({name,value})=>
                                   request.cookies.set(name,value)
                            )
                             supabaseResponse = NextResponse.next({
                                    request //the response we're going to send back, which Supabase may need to update with fresh cookies.
                             })

                             cookiesToSet.forEach(({value,name,options})=>
                                   supabaseResponse.cookies.set(name,value,options)
                            )
                                   
                            }
                     }
              }
       )
       //checking the Supabase session
       const {data :{user}} = await supabase.auth.getUser()
       console.log('MIDDLEWARE USER:', user)

       return supabaseResponse

}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}