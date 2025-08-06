import './ViewCreator.css';
import React, { useState, useEffect } from 'react';
import { supabase } from '../client.js';
import { Link, useParams } from 'react-router-dom';

const ViewCreator = () => {

    const { id } = useParams();
    const [creator, setCreator] = useState(null);

    useEffect(() => {
        const fetchCreator = async () => {
            const { data, error } = await supabase
                .from('Creators')
                .select()
                .eq('id', id)
                .single();
    
            if (error) {
                console.error("Error fetching creator:", error);
            }
            else if (data) {
                setCreator(data);
            }
        };
        fetchCreator();
    }, [id]);

    const handleDelete = async () => {
        const { error } = await supabase
            .from('Creators')
            .delete()
            .eq('id', id);

        if (error) {
            console.error("Error deleting the creator: ", error);
        }
        else {
            window.location = "/";
        }
    }
    
    if (!creator) {
        return <p className="loading">Loading creator details...</p>;
    }

    return (
        <div className="ViewCreator">
            <h2>{creator.name}</h2>
            <h2 className="url"><a href={creator.url} target="_blank" rel="noopener noreferrer">{creator.url}</a></h2>
            
            {creator.imageURL && (
                <img src={creator.imageURL} alt={creator.name} className="detail-image" />
            )}
            <p>{creator.description}</p>
            <div className="btn-row">
                <div className="edit-delete-btn">
                    <Link to={`/edit/${id}`}>
                        <button className="edit-detail-button">Edit</button>
                    </Link>
                    <button className="delete-detail-button" onClick={handleDelete}>Delete</button>
                </div>
            </div>
        </div>
    );
}

export default ViewCreator;