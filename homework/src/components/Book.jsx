
export const Book=(props)=>{

    const { book } =props;
    const showDetailes=() =>{
        alert(`שם הספר: ${book.name}, תאריך פרסום: ${book.PublicationDate}, זמין להשאלה: ${book.AvailableForLoan}`);
    }


    return <li className="book" >
      
        <h1 style={{color: book.loanAmount > 10 ? 'red' : 'black'}}> { book.name} {book.Author}</h1>
        <h4>{((book.PublicationDate)>=new Date(new Date().setMonth(new Date().getMonth() - 2)))?'ספר חדש':''}</h4>
        {book.AvailableForLoan ? <button onClick={showDetailes}>השאל</button>:'' }
         </li>
}

