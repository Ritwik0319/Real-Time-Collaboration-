import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import TeamPage from './pages/TeamPage';
import TaskBoard from './pages/TaskBoard';
import DocumentEditor from './pages/DocumentEditor';
import ChatPage from './pages/ChatPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/team/:teamId" element={<TeamPage />} />
            <Route path="/team/:teamId/tasks" element={<TaskBoard />} />
            <Route path="/team/:teamId/docs" element={<DocumentEditor />} />
            <Route path="/team/:teamId/chat" element={<ChatPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
