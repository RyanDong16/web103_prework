import './EditCreator.css';
import React, { useState, useEffect } from 'react';
import { supabase } from '../client.js';
import { useParams } from 'react-router-dom';

const EditCreator = ({data}) => {

    const {id} = useParams();
    const [creator, setCreator] = useState({id: null, name: "", url: "", description: "", imageURL: ""});

    useEffect(() => {
        const fetchCreator = async () => {
            const { data } = await supabase
                .from('Creators')
                .select()
                .eq('id', id)
                .single();
            if (data) setCreator(data);
        };
        fetchCreator();
    }, [id]);

    const updateCreator = async (event) => {
        event.preventDefault();

        if (creator.name.trim() === "") {
            alert("Name is required.");
            return;
        }

        await supabase
            .from('Creators')
            .update({
                name: creator.name,
                url: creator.url,
                description: creator.description,
                imageURL: creator.imageURL
            })
            .eq('id', id);

            window.location = "/";
        }

        const deleteCreator = async (event) => {
            event.preventDefault();
            await supabase
                .from('Creators')
                .delete()
                .eq('id', id);

                window.location = "/";
            }

        const handleChange = (event) => {
            const {name, value} = event.target;
            setCreator( (prev) => {
                return {
                    ...prev,
                    [name]:value,
                }
            })
        }

        return (
            <div className="EditCreator">
                <h1>Edit Your Creator</h1>
                <form>
                    <div className="name-container">
                        <label className="name">Name</label> <br />
                        <input type="text" id="name" name="name" value={creator.name} onChange={handleChange} /><br />
                        <br/>
                    </div>

                    <div className="url-container">
                        <label className="url">Url</label> <br />
                        <input type="text" id="url" name="url" value={creator.url} onChange={handleChange} /><br />
                        <br/>
                    </div>

                    <div className="description-container">
                        <label className="description">Description</label><br />
                        <textarea rows="5" cols="50" id="description" name="description" value={creator.description} onChange={handleChange} />
                        <br/>
                    </div>

                    <div className="imageURL-container">
                        <label className="imageURL">Image URL</label><br />
                        <input type="url" id="imageURL" name="imageURL" value={creator.imageURL} onChange={handleChange} /><br />
                        <br />
                    </div>

                    <div className="click-container">
                        <input className="submitButton" type="submit" value="Submit" onClick={updateCreator} />
                        <button className="deleteButton" onClick={deleteCreator}>Delete</button>
                    </div>
                </form>
            </div>
        );
    }

    export default EditCreator;