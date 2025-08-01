'use client'

import { UserType } from "@/types/userType"
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"

export const useUsers = (page: number) => {
    const [users, setUsers] = useState<UserType[]>([])
    const searchParams = useSearchParams()
    //const page = parseInt(searchParams.get("page") || "1");


    const fetchUsers = async () => {
        const res = await fetch(`https://gorest.co.in/public/v2/users?page=${page}`, {
        method: "GET",
        headers: {"Content-Type": "application/json"},
        })

        const usersData = await res.json();

        setUsers(usersData);
    }

    useEffect(() => {
        fetchUsers();
    }, [page])
    
    return {
        users
    }
}