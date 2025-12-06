import { useEffect, useState } from "react";
import { getBooks ,addBook} from "../data/BookList";
import { Book } from "./book";
import { nanoid } from 'nanoid';

export function Books_list() {


    const [books, setBooks] = useState([])
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);

    const loadBooks = async () => {
    //  debugger;
        setError(false);
        setLoading(true);
        try {
            const books = await getBooks();
            setBooks(books)
        } catch(error) {
            console.log('happen error ' + error);
            setError(true)
        } finally {
            setLoading(false)
        }


    }

    useEffect(() => {
        loadBooks();
    },[])
    const addNewBook =async (event) => {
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
        const newBooks = await addBook(book);
        setBooks(newBooks);

    }


    return (
        <>
            <h2>the list books:</h2>
             <h3>{loading && 'loading... please wait'}</h3>
            <h3> {error && 'happen error in load data'}</h3>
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