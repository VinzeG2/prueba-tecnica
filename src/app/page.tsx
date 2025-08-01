'use client'

import User from "@/components/users/User";
import UserList from "@/components/users/UserList";
import { useSearch } from "@/hooks/useSearch";
import { useUsers } from "@/hooks/useUsers";
import { UserType } from "@/types/userType";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function Home() {


  const searchParams = useSearchParams();
  const router = useRouter()
  const pathname = usePathname()

  const page = parseInt(searchParams.get("page") || "1", 10)

  console.log(page);
  

  const [searchInputName, setSearchInputName] = useState("")
  const [loadingSeach, setLoadingSeach] = useState(false)


  
  const {users} = useUsers(page);
  const { 
    handleSearch,
    searchActive,
    setUserName,
    usersSearched,
    userName
  } = useSearch()
  

  const handleSubmit = async () => {
    setLoadingSeach(true)

    if (searchInputName !== "") {
      await handleSearch(searchInputName)
    }

    setLoadingSeach(false)
  }


  const handlePageChange = (newPage: number) => {

    console.log(pathname);
    
    router.push(`${pathname}?page=${newPage}`)
  }

  return (
    <>
      <div className="mb-3">
        buscador: 
        <input type="text" onChange={(e) => setSearchInputName(e.target.value)}/>
        <button onClick={() => handleSubmit()}>submit</button>
      </div>
      <UserList 
        loading={loadingSeach}
        searchActive={searchActive}
        users={users}
        searchResults={usersSearched}
        page={page}
        onPageChange={handlePageChange}
      />
    </>
    
  );
}
