import { getBooks } from "../data/BookList"
import { useEffect, useState } from "react";

export const Author=(props)=>{
   
       const [list, setBooks] = useState([])
       useEffect(() => {
           getBooks().then((data) => {
               setBooks(data);
           })
       })
    return (
         <ul>
       { list.map(a=><li>{a.Author}</li> )}
       </ul>
    )
      
}