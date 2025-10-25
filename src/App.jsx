import './App.css'
import {useState} from 'react'

function App() {

  let [title, setTitle] = useState(['안녕하세요 대파빵입니다', '집가고싶다', '배가 고프다'])

  let [like, setLike] = useState(0)
  
  let array = [1, 2, 3]
  array.map(function () {
    console.log('ㅎㅇ')
  })
  
  function plusLike() {
    setLike(like + 1)
  }

  function edit() {
    let copy = [...title]
    copy[0] = '집가고싶다'
    setTitle(copy)
  }

  return (
      <div className='app'>

        <div className='header'>
          <div>리액트 블로그</div>
        </div>

        {title.map(() => {
          return (
          <div className='list'>
            <h4>{ title[0] }</h4>
            <p>좋아요 : {like}</p>
            <button onClick={plusLike}>좋아요 누르기</button>
            <p>10월 19일</p>
            <button onClick={edit}>수정하기</button>
          </div>
          )
        })}
      </div>

  )
}

export default App
