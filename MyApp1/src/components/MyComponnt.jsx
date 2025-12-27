import React from 'react'

function MyComponnt() {
  return (
    <div>
      <h1>Hello from components</h1>
      <form action="/tejas">
        Enter name : <input type="text" />
        Enter password : <input type="password" />
        <br />
        <input type="submit" />
      </form>
    </div>
  )
}

export default MyComponnt
