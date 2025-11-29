import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Title } from './components/Title'
import { Books_list } from './components/Books_list'
import { Loan_conditions } from './components/Loan_conditions'
import { useState } from 'react'
import { Author } from './components/Author'

function App() {
  const [showAuthor, setAuthor] = useState(false);

  const funcShowAuthor = () => {
       debugger;
    setAuthor(!showAuthor);
  }

  const [showInputDetailes, setShowInput] = useState(false);
  const funcShowName = () => {
  
    setShowInput(!showInputDetailes)
  }

  const [showButton, setButton] = useState(true);
  const funcShowButton = () => {
    
    setButton(!showButton)
  }

  const[lName,setLName]  = useState('');
  const updateName=(name)=>{
    setLName(name)
  }
  const setName = (name) => {
     updateName(name);
    funcShowName();
    funcShowButton();
  }
  const onClick = () => {

    funcShowName();
  }

  return (
    <>
      {lName != '' ? <p>שלום {lName}</p> : ''}
      {showButton ? <button onClick={onClick}>פרטי ספרנית</button> : ''}
      {showInputDetailes ? <div>
        <input
          type="text"
          name="Librarian name"
          onKeyDown={e => {
            if (e.key === "Enter") {
              setName(e.target.value);
            }
          }}
        />
        <label htmlFor="Librarian name">שם ספרנית: </label>
      </div> : ''}
      <Title len="xx-large" />
      <Books_list color="red" />
      <Loan_conditions />
      <button onClick={funcShowAuthor}>{showAuthor ? 'להסתרת' : 'להצגת'} הסופרים</button>
      {showAuthor ? <Author /> : ''}
      
    </>
  )
}

export default App
