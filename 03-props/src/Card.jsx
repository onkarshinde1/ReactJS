import React from 'react'

const Card = (data) => {
    console.log(data)
  return (
    <>
        <div className="parent">
            <div className="card">
                  <img className='img' src="https://images.unsplash.com/photo-1794645572807-48bd591695a8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="img" />
                  <h1>{data.user},{data.age}</h1>
                  <p>{data.about}</p>
                  <button>View more</button>
            </div>
        </div>
    </>
  )
}

export default Card