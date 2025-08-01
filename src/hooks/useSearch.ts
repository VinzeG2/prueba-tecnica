'use client'

import { UserType } from "@/types/userType"
import { useState } from "react"

export const useSearch = () => {

    const [usersSearched, setUsersSearched] = useState<UserType[]>([])

   const [userName, setUserName] = useState<string|null>(null)

  const [searchActive, setSearchActive] = useState(false)

  const handleSearch = async (userName: string): Promise<UserType[]>  => {

    setSearchActive(true)

    
        const res = await fetch(`https://gorest.co.in/public/v2/users?name=${userName}`, {
        method: "GET",
        headers: {"Content-Type": "application/json"},
        })

        const user: UserType[] = await res.json();

        setUsersSearched(user);

        return user
    
    
  }

  return {
    handleSearch,
    searchActive,
    setUserName,
    usersSearched,
    userName
  }
}