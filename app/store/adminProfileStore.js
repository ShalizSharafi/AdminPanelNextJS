import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const defaultProfile = {
  name: 'Admin',
  email: 'admin@example.com',
  phone: '',
  role: 'Admin',
  src: '/images/admin.png',
}

export const useAdminProfileStore = create(
       persist(
              (set)=>({///we use set to update
              profile : defaultProfile, //This defines our initial profile state.

                     updateProfile :(newProfile)=>
                            set((state)=>({
                                   profile :{
                                          ...state.profile,//...state.profile copies all the existing information first.
                                          ...newProfile,//...newProfile overrides only the properties that the user actually changed
                                   },
                            })),

                            resetProfile : () =>set({profile :defaultProfile})
              })
       ),
       {
              name:'admin-profile-storage',
               skipHydration: true,
       }
)