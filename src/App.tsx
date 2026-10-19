import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { showProjectLog } from './data/projects';
import PageLayout from './layouts/PageLayout';
import { useTheme } from './hooks/useTheme';

const Home = lazy(() => import('./pages/Home'));
const BlogList = lazy(() => import('./pages/BlogList'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const About = lazy(() => import('./pages/About'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

const App = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <BrowserRouter>
      <PageLayout isDark={isDark} onToggleTheme={toggleTheme}>
        <Suspense fallback={<main className="section"><div className="shell"><p>Loading...</p></div></main>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<BlogList />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            {showProjectLog && <Route path="/projects/:id" element={<ProjectDetails />} />}
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </PageLayout>
    </BrowserRouter>
  );
};

export default App;
