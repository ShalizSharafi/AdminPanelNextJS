import React from 'react'
import { connection } from 'next/server'
import { Suspense } from 'react'
import ReportsMainLayout from '@/components/reportsLayout/ReportsMainLayout'
import { getReports } from '@/lib/API/getReports'
import { getAnalytics } from '@/lib/API/getAnalytics'

async function Reports() {
       await connection()
       const {revenueByMonth,topCategories,topProducts,salesPerformance} = await getAnalytics()
       // const supabase = await createClient()
       // const {data,error} = await supabase.from('reports').select('*').order('name')
       // if(error) throw new Error (error.message)
       const reports = await getReports()
       console.log('REPORTS:', reports)
       return(
             <div className='mt-20 w-full min-h-screen bg-greenAwesome/10 flex flex-wrap p-5 '>
              <ReportsMainLayout topCategories={topCategories} revenueByMonth={revenueByMonth} salesPerformance={salesPerformance} reports={reports} topProducts={topProducts}/> 
             </div>
       )
}

export default function page() {
  return (
      <Suspense fallback={<p>loading....</p>}>
         <Reports/>
      </Suspense>
    )
}
