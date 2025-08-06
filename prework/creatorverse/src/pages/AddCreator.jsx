import './AddCreator.css';
import React, { useState, useEffect } from 'react';
import { supabase } from '../client.js';

const AddCreator = () => {

    const [creator, setCreator] = useState({name: "", url: "", description: "", imageURL: ""});

    const addCreator = async (event) => {
        event.preventDefault();

        if (creator.name.trim() === "") {
            alert("Name is required.");
            return;
        }

         const { data, error } = await supabase
            .from('Creators')
            .insert({name: creator.name, url: creator.url, description: creator.description, imageURL: creator.imageURL})
            .select();

        if (error) {
            console.error("Error inserting creator: ", error);
            return;
        }

        window.location = "/";
    }

    const handleChange = (event) => {
        const {name, value} = event.target
        setCreator( (prev) => {
            return {
                ...prev,
                [name]:value,
            }
        });
    }

    return (
        <div className="AddCreator">
            <h1>Add Your Creator</h1>
            <form>
                <div className="name-container">
                    <label className="name">Name</label> <br />
                    <input required type="text" id="name" name="name" placeholder="Required" onChange={handleChange} /><br />
                    <br/>
                </div>

                <div className="url-container">
                    <label className="url">URL</label><br />
                    <input required type="text" id="url" name="url" placeholder="YouTube Channel" onChange={handleChange} /><br />
                    <br />
                </div>

                <div className="description-container">
                    <label className="description">Description</label><br />
                    <textarea rows="5" cols="50" id="description" placeholder="Optional" name="description" onChange={handleChange} />
                    <br/><br />
                </div>

                <div className="imageURL-container">
                    <label className="imageURL">Image URL</label><br />
                    <input type="url" id="imageURL" name="imageURL" placeholder="https://example.com/image.jpg" onChange={handleChange} /><br />
                    <br />
                </div>

                <input type="submit" value="Submit" onClick={addCreator} /><br />
            </form>
        </div>
    );  
}

export default AddCreator;