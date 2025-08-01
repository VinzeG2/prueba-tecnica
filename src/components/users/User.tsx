'use client'

import { useSearch } from "@/hooks/useSearch";
import { UserType } from "@/types/userType";
import { useState } from "react";

interface UserProps {
    id?: number,
    name: string,
    email: string,
    gender?: string,
    status: string
}

function User({id, name, email, gender, status}:UserProps) {

    const [detailedUser, setDetailedUser] = useState<UserType | null>(null)

    const { 
        handleSearch,
        searchActive,
        setUserName,
        usersSearched
    } = useSearch()

    const handleDetail = async () => {
        try {
            
            const users = await handleSearch(name)

            if (usersSearched.length > 0) {
                setDetailedUser(usersSearched[0])
            } else {
                setDetailedUser(null)
            }
            
        } catch (error) {
            console.error();
            
        }
        
     
    }

  return (
    <div className="pt-2 pb-2" onClick={handleDetail}>
        <div>{id}</div>
        <div>{name}</div>
        <div>{email}</div>
        <div>{status}</div>

        {detailedUser? <>
            <div>{detailedUser.gender}</div>
            {/* aca pueden ir mas detalles que se cargen de la info, 
            asumo que la idea es no sobrecargar toodos los datos */}
        </> : null}
    </div>
  )
}
export default User


//   "id": 8029065,
//         "name": "Chandrakin Sethi",
//         "email": "chandrakin_sethi@white.test",
//         "gender": "female",
//         "status": "inactive"