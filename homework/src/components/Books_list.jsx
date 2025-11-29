import { useEffect, useState } from "react";
import { getBooks ,addBook} from "../data/BookList";
import { Book } from "./book";
import { nanoid } from 'nanoid';

export function Books_list() {


    const [books, setBooks] = useState([])
    useEffect(() => {
        getBooks().then((data) => {
            setBooks(data);
        })
    })
    const addNewBook = (event) => {
        event.preventDefault();
        const book = {
            id: nanoid(),
            name: event.target.nameBook.value,
            loanAmount: 0,
            PublicationDate: new Date('2026-01-01'),
            AvailableForLoan: true,
            Author: event.target.author.value
        }

        event.target.reset();
        addBook(book).then(newList => {
            setBooks(newList);
        })
    }


    return (
        <>
            <h2>the list books:</h2>
            <ul style={{ listStyleType: 'none' }}>

                {books.map(b => <Book key={b.id} book={b} />)}
            </ul>
            <form action="" onSubmit={addNewBook}>

                <input type="text" name='nameBook' />
                <label htmlFor="nameBook">שם הספר</label>
                <input type="text" name='author' />
                <label htmlFor="author">שם הסופר</label><br />
                <button>הוספת ספר חדש</button>
            </form>

        </>

    )
}