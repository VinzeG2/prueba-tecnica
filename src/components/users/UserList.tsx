import { UserType } from "@/types/userType";
import User from "./User";
import Loading from "../indicators/Loading";
import Message from "../indicators/Message";

interface UserListProps {
    loading: boolean; 
    searchActive: boolean; 
    users: UserType[]; 
    searchResults: UserType[]; 
    page: number;
    onPageChange: (nextPage: number) => void;
    hasNextPage?: boolean 
}

function UserList({
    loading, 
    searchActive, 
    users, 
    searchResults,
    page,
    onPageChange,
    hasNextPage = true,
}:UserListProps ) {

     if (loading) {
      return <Loading />
    }

     if (searchActive) {
      if (searchResults.length > 0) {
        return searchResults.map((user) => (
          <User
            email={user.email}
            status={user.status}
            name={user.name}
            key={user.id}
          />
        ));
      } else {
        return <Message>No se encontraron usuarios.</Message>
      }
    }


    return (<div>{users.map((user) => (
      <User
        email={user.email}
        status={user.status}
        name={user.name}
        key={user.id}
      />
    ))}

      <div>
        <button onClick={()=>onPageChange(page-1)}>Anterior</button>
        <span className="ml-1 mr-1">Pagina {page}</span>
        <button onClick={()=>onPageChange(page+1)}>Next</button>
      </div>

    </div>);

   
    

}
export default UserList