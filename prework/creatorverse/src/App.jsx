import React from 'react';
import './App.css';
import { Link, useRoutes } from 'react-router-dom';
import AddCreator from './pages/AddCreator.jsx';
import ShowCreators from './pages/ShowCreators.jsx';
import EditCreator from './pages/EditCreator.jsx';
import ViewCreator from './pages/ViewCreator.jsx';
import NavBar from './components/NavBar.jsx';

const App = () => {

  const creators = [{
    'id':'', 
    'name': '',
    'url': '',
    'description': '',
    'imageURL': ''
  }];

  let element = useRoutes([
    { path: "/", element:<ShowCreators data={creators} /> },
    { path: "/edit/:id", element: <EditCreator data={creators} /> },
    { path: "/new", element: <AddCreator /> },
    { path: "/summary/:id", element: <ViewCreator /> }
  ]);

  return (
    <div className="App">
      <NavBar />
      <h1>CREATORVERSE</h1>
      <h2>Spotlight your favorite YouTube creators within the Creatorverse!</h2>
      {element}
    </div>
  );
}

export default App;
