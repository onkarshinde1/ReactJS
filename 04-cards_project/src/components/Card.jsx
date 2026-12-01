import React from 'react'
import { Bookmark } from 'lucide-react';

const Card = (props) => {
    return (
        <>

            <div className="card">
                <div className="top">
                    <img
                        src={props.img}
                        alt="Company logo"
                    />

                    <button className='save-btn'>
                        SAVE <Bookmark size={14} />
                    </button>
                </div>

                <div className="center">
                    <h2>{props.company} <span className='timestamp'>{props.datePosted}</span>
                    </h2>
                    <h3>{props.post}</h3>
                    <div className='shift'>
                        <h4>{props.tag1}</h4>
                        <h4> {props.tag2}</h4>
                    </div>
                </div>

                <div className="bottom">
                    <div>
                        <h4 className='pay'>{props.pay}</h4>
                        <h5 className='location'>{props.location}</h5>
                    </div>
                    <button className='apply-btn'>Apply Now</button>
                </div>
            </div>

        </>
    )
}

export default Card