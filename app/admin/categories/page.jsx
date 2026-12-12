import React, { Suspense } from 'react'
import { createClient } from '@/lib/supabaseServer'
import CategoryMainLayout from '@/components/categoriesLayout/CategoryMainLayout'
import { connection } from 'next/server'
import { getAnalytics } from '@/lib/API/getAnalytics'

async function Categories() {
         await connection()
         const {topCategories} = await getAnalytics()
         
 const supabase = await createClient()
 const {data, error} = await supabase.from('categories').select('*').order('name')
 if(error) throw new Error (error.message)
       return (
      <div className='mt-20 w-full min-h-screen bg-yellowAwesome/10 flex flex-wrap p-5 '>
        <CategoryMainLayout topCategories={topCategories} categories={data}/>
      </div>
      )
}

export default function page() {
  return (
    <Suspense fallback={<p>loading....</p>}>
       <Categories/>
    </Suspense>
  )

}
