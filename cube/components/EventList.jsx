import React from 'react'
import Event from '../components/Event'

export default function EventList(){
    

    return <div className="card-main border border-secondary rounded text-dark mt-1 ms-1 overflow-scroll">
        <div className="m-0 p-1 bg-dark text-white fw-bold text-center">Upcoming Events</div>
        <div className="m-0 ps-1">
            <Event />
        </div>
    </div>
}