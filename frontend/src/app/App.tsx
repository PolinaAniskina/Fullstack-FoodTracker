import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from '../shared/ui/Layout';
import { DiaryPage } from '../pages/DiaryPage';
import { AddMealPage } from '../pages/AddMealPage';
import { StatsPage } from '../pages/StatsPage';
import { ProfilePage } from '../pages/ProfilePage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<DiaryPage />} />
          <Route path="add" element={<AddMealPage />} />
          <Route path="stats" element={<StatsPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;