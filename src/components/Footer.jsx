import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const Footer = () => {

  const {pages,totalPages,changePageHandle}=useContext(AppContext);

  return (
    <div className='footer'>
      <div >
        { pages > 1 &&
          (<button className='but' onClick={()=>changePageHandle(pages-1)}>
            Previous
          </button>)
        }
        { pages < totalPages &&
          (<button  onClick={()=>changePageHandle(pages+1)}>
            Next
          </button>)
        }
      </div>

      <p className='p'>Page {pages} of {totalPages}</p>

    </div>
  )
}

export default Footer
