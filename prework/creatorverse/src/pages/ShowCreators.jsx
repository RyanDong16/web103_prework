import './ShowCreators.css';
import React, { useState, useEffect } from 'react';
import { supabase } from '../client.js';
import Card from '../components/Card.jsx';

const ShowCreators = (props) => {

    const [creators, setCreators] = useState([]);

    useEffect(() => {
        const fetchCreators = async () => {
            const {data} = await supabase
                .from('Creators')
                .select()
                .order('created_at', { ascending: false })
            if (data) {
                setCreators(data);
            }
        }
        fetchCreators();
    }, [props]);


    return (
        <div className="ShowCreators">
            <div className="creators-container">
            {
                creators && creators.length > 0 ?
                [...creators].map((creator,index) => 
                    <Card
                        key={creator.id} id={creator.id} created_at={creator.created_at} name={creator.name}
                        url={creator.url} description={creator.description} imageURL={creator.imageURL}
                    />
                ) : <h2>{'No Creators Yet'}</h2>
            }
            </div>
        </div>
    );
}

export default ShowCreators;