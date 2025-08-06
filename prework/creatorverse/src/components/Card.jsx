import './Card.css';
import React, { useState } from 'react';
import more from './more.png';
import { Link } from 'react-router-dom';
import { supabase } from '../client.js';

const Card = (props) => {
    return (
        <div className="Card">
            <img src={props.imageURL} alt={props.name} className="detail-image" />
            <h1 className="name">{props.name}</h1>
            <h1 className="url"><a href={props.url} target="_blank" rel="noopener noreferrer">{props.url}</a></h1>
            <h1 className="description">{props.description}</h1>
            <div className="btn-container">
                <Link to={`/summary/${props.id}`}>
                    <button className="explore-btn">Explore</button>
                </Link>
                <Link to={'edit/'+ props.id}>
                    <img className="moreButton" alt="edit button" src={more} />
                </Link>
            </div>
        </div>
    );
}

export default Card;