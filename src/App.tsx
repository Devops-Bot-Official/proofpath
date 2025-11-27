import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from '@/pages/Index';
import Feed from '@/pages/Feed';
import MyGoals from '@/pages/MyGoals';
import GoalDetail from '@/pages/GoalDetail';
import Circles from '@/pages/Circles';
import CircleDetail from '@/pages/CircleDetail';
import Leaderboard from '@/pages/Leaderboard';
import Profile from '@/pages/Profile';
import Settings from '@/pages/Settings';
import { Layout } from '@/components/Layout';
import { AppProvider } from '@/contexts/AppContext';
import { CreateGoalModal } from '@/components/CreateGoalModal';
import { Toaster } from 'sonner';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

function App() {
  return (
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <AppProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/feed" element={<Feed />} />
              <Route path="/my-goals" element={<MyGoals />} />
              <Route path="/goal/:id" element={<GoalDetail />} />
              <Route path="/circles" element={<Circles />} />
              <Route path="/circles/:id" element={<CircleDetail />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/profile/:id" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
            <CreateGoalModal />
          </Layout>
          <Toaster richColors />
        </AppProvider>
      </QueryClientProvider>
    </BrowserRouter>
  );
}

export default App;
