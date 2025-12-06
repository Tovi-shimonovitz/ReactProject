const books = [

    {
        id: 1,
        name: "ספר התודעה",
        loanAmount: 2,
        PublicationDate: new Date('2023-01-01'),
        AvailableForLoan: true,
        Author: "moshe chohen"
    },
    {
        id: 2,
        name: "מסילת ישרים",
        loanAmount: 12,
        PublicationDate: new Date('2025-09-12'),
        AvailableForLoan: false,
        Author: "aharon levi"

    },
    {
        id: 3,
        name: "מעגל סגור",
        loanAmount: 6,
        PublicationDate: new Date('2025-10-10'),
        AvailableForLoan: true,
        Author: "meir adler"
    },
    {
        id: 4,
        name: "מהלאל",
        loanAmount: 22,
        PublicationDate: new Date('2010-12-23'),
        AvailableForLoan: true,
        Author: "arye frid"
    }
];

export const getBooks = () => {
    return new Promise((resolve, reject) => {
        const num = Math.random() * 3;
        if (num >  2) {
            reject('call service failed');
        } else {
            resolve([...books]);
        }
        
    })
}

export const addBook=(newBook)=>{
    books.push(newBook);
    return Promise.resolve([...books]);
}