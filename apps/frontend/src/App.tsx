import { Routes, Route } from 'react-router-dom';
import { Guard } from '@/routes/Guard';
import { Auth } from '@/routes/Auth';
import { Home } from '@/routes/Home';
import { Chat } from '@/routes/Chat';
import { Profile } from '@/routes/Profile';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route 
          path="/auth" 
          element={
            <Guard requireAuth={false}>
              <Auth />
            </Guard>
          } 
        />
        <Route 
          path="/home" 
          element={
            <Guard requireAuth={true}>
              <Home />
            </Guard>
          } 
        />
        <Route 
          path="/chat" 
          element={
            <Guard requireAuth={true}>
              <Chat />
            </Guard>
          } 
        />
        <Route 
          path="/profile" 
          element={
            <Guard requireAuth={true}>
              <Profile />
            </Guard>
          } 
        />
        <Route path="/" element={<Guard requireAuth={true}><Home /></Guard>} />
      </Routes>
    </div>
  );
}

export default App;
