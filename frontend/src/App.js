import { useState, useEffect } from 'react';
import {
  Box,
  CssBaseline,
  ThemeProvider,
  createTheme,
  useMediaQuery,
  Fab,
  Zoom,
  Snackbar,
  Alert
} from '@mui/material';
import { Add, SmartToy } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

// Import components
import Header from './components/Header';
import SidebarNew from './components/SidebarNew';
import Dashboard from './components/Dashboard';
import ContentCreator from './components/ContentCreator';
import EnhancementPanel from './components/EnhancementPanel';
import OptimizationPanel from './components/OptimizationPanel';
import ContentLibrary from './components/ContentLibrary';
import TrendingHashtags from './components/TrendingHashtags';

const API_BASE_URL = 'http://localhost:8000/api';

function App() {
  // Theme and UI state
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const isMobile = useMediaQuery('(max-width:900px)');

  // Data state
  const [contents, setContents] = useState([]);
  const [newContent, setNewContent] = useState({ 
    title: '', 
    content: '', 
    platforms: ['instagram'],
    category: 'general',
    content_type: 'general'
  });
  const [optimization, setOptimization] = useState(null);
  const [enhancement, setEnhancement] = useState(null);
  const [loading, setLoading] = useState(false);
  const [enhanceLoading, setEnhanceLoading] = useState(false);
  const [platforms, setPlatforms] = useState([]);
  const [categories, setCategories] = useState([]);
  const [trendingInfo, setTrendingInfo] = useState(null);
  const [selectedTitleSuggestion, setSelectedTitleSuggestion] = useState(null);
  const [selectedContentSuggestion, setSelectedContentSuggestion] = useState(null);
  
  // Notification state
  const [notification, setNotification] = useState({ open: false, message: '', severity: 'info' });

  // Create theme
  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: '#1976d2',
        light: '#42a5f5',
        dark: '#1565c0',
      },
      secondary: {
        main: '#dc004e',
        light: '#ff5983',
        dark: '#9a0036',
      },
      success: {
        main: '#2e7d32',
        light: '#4caf50',
        dark: '#1b5e20',
      },
      warning: {
        main: '#ed6c02',
        light: '#ff9800',
        dark: '#e65100',
      },
      background: {
        default: darkMode ? '#0a0a0a' : '#fafafa',
        paper: darkMode ? '#1a1a1a' : '#ffffff',
      },
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h1: { fontWeight: 700 },
      h2: { fontWeight: 700 },
      h3: { fontWeight: 600 },
      h4: { fontWeight: 600 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            boxShadow: darkMode 
              ? '0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -2px rgba(0, 0, 0, 0.2)'
              : '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
            borderRadius: 16,
            border: darkMode ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.05)',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            textTransform: 'none',
            fontWeight: 600,
            boxShadow: 'none',
            '&:hover': {
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)',
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            fontWeight: 500,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
    },
  });

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const initializeApp = async () => {
      await Promise.all([
        fetchContents(),
        fetchPlatforms(),
        fetchCategories(),
        fetchTrendingInfo()
      ]);
    };
    
    initializeApp();
  }, []);

  const showNotification = (message, severity = 'info') => {
    setNotification({ open: true, message, severity });
  };

  const fetchContents = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/content`);
      setContents(response.data);
    } catch (error) {
      console.error('Error fetching contents:', error);
      showNotification('Failed to load content library', 'error');
    }
  };

  const fetchPlatforms = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/platforms`);
      setPlatforms(response.data.platforms);
    } catch (error) {
      console.error('Error fetching platforms:', error);
      showNotification('Failed to load platforms', 'error');
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/categories`);
      setCategories(response.data.categories);
    } catch (error) {
      console.error('Error fetching categories:', error);
      showNotification('Failed to load categories', 'error');
    }
  };

  const fetchTrendingInfo = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/hashtags/trending`);
      setTrendingInfo(response.data);
    } catch (error) {
      console.error('Error fetching trending info:', error);
      showNotification('Failed to load trending hashtags', 'error');
    }
  };

  const handleEnhance = async () => {
    if (!newContent.title || !newContent.content) {
      showNotification('Please enter both title and content', 'warning');
      return;
    }

    setEnhanceLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/enhance/complete`, {
        title: newContent.title,
        content: newContent.content,
        platform: newContent.platforms[0] || 'general'
      });
      setEnhancement(response.data);
      setActiveTab('enhance');
      showNotification('AI enhancement completed successfully!', 'success');
    } catch (error) {
      console.error('Error enhancing content:', error);
      showNotification('Failed to enhance content', 'error');
    } finally {
      setEnhanceLoading(false);
    }
  };

  const handleOptimize = async () => {
    if (!newContent.content) {
      showNotification('Please enter content to optimize', 'warning');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/optimize`, {
        content: newContent.content,
        platforms: newContent.platforms,
        category: newContent.category,
        content_type: newContent.content_type
      });
      setOptimization(response.data);
      setActiveTab('optimize');
      showNotification('AI optimization completed successfully!', 'success');
    } catch (error) {
      console.error('Error optimizing content:', error);
      showNotification('Failed to optimize content', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newContent.title || !newContent.content) {
      showNotification('Please fill in all required fields', 'warning');
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API_BASE_URL}/content`, {
        ...newContent,
        user_id: 1 // Demo user
      });
      
      // Reset form
      setNewContent({ 
        title: '', 
        content: '', 
        platforms: ['instagram'],
        category: 'general',
        content_type: 'general'
      });
      setOptimization(null);
      setEnhancement(null);
      setSelectedTitleSuggestion(null);
      setSelectedContentSuggestion(null);
      
      await fetchContents();
      setActiveTab('library');
      showNotification('Content created and scheduled successfully!', 'success');
    } catch (error) {
      console.error('Error creating content:', error);
      showNotification('Failed to create content', 'error');
    } finally {
      setLoading(false);
    }
  };

  const refreshTrendingHashtags = async () => {
    try {
      setLoading(true);
      await axios.post(`${API_BASE_URL}/hashtags/refresh`);
      await fetchTrendingInfo();
      if (optimization) {
        await handleOptimize();
      }
      showNotification('Trending hashtags refreshed successfully!', 'success');
    } catch (error) {
      console.error('Error refreshing hashtags:', error);
      showNotification('Failed to refresh trending hashtags', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handlePlatformChange = (platformId) => {
    const updatedPlatforms = newContent.platforms.includes(platformId)
      ? newContent.platforms.filter(p => p !== platformId)
      : [...newContent.platforms, platformId];
    
    setNewContent({ ...newContent, platforms: updatedPlatforms });
  };

  const applyTitleSuggestion = (suggestion) => {
    setNewContent({ ...newContent, title: suggestion.title });
    setSelectedTitleSuggestion(suggestion);
    showNotification('Title suggestion applied!', 'success');
  };

  const applyContentSuggestion = () => {
    if (enhancement?.content_enhancement?.improved_content) {
      setNewContent({ ...newContent, content: enhancement.content_enhancement.improved_content });
      setSelectedContentSuggestion(enhancement.content_enhancement);
      showNotification('Enhanced content applied!', 'success');
    }
  };

  const handleSearch = (query) => {
    // Implement search functionality
    console.log('Searching for:', query);
    showNotification(`Searching for: ${query}`, 'info');
  };

  const renderContent = () => {
    const pageTransition = {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -20 },
      transition: { duration: 0.3 }
    };

    switch (activeTab) {
      case 'dashboard':
        return (
          <motion.div {...pageTransition}>
            <Dashboard 
              contents={contents}
              trendingInfo={trendingInfo}
              onRefresh={fetchTrendingInfo}
            />
          </motion.div>
        );
      
      case 'create':
        return (
          <motion.div {...pageTransition}>
            <ContentCreator
              newContent={newContent}
              setNewContent={setNewContent}
              platforms={platforms}
              categories={categories}
              onSubmit={handleSubmit}
              onEnhance={handleEnhance}
              onOptimize={handleOptimize}
              onPlatformChange={handlePlatformChange}
              loading={loading}
              enhanceLoading={enhanceLoading}
              selectedTitleSuggestion={selectedTitleSuggestion}
              selectedContentSuggestion={selectedContentSuggestion}
            />
          </motion.div>
        );
      
      case 'enhance':
        return (
          <motion.div {...pageTransition}>
            <EnhancementPanel
              enhancement={enhancement}
              onApplyTitle={applyTitleSuggestion}
              onApplyContent={applyContentSuggestion}
              selectedTitleSuggestion={selectedTitleSuggestion}
              selectedContentSuggestion={selectedContentSuggestion}
              onBackToCreate={() => setActiveTab('create')}
            />
          </motion.div>
        );
      
      case 'optimize':
        return (
          <motion.div {...pageTransition}>
            <OptimizationPanel
              optimization={optimization}
              onRefreshHashtags={refreshTrendingHashtags}
              loading={loading}
              onBackToCreate={() => setActiveTab('create')}
            />
          </motion.div>
        );
      
      case 'library':
        return (
          <motion.div {...pageTransition}>
            <ContentLibrary
              contents={contents}
              onRefresh={fetchContents}
            />
          </motion.div>
        );
      
      case 'trending':
        return (
          <motion.div {...pageTransition}>
            <TrendingHashtags
              trendingInfo={trendingInfo}
              onRefresh={refreshTrendingHashtags}
              loading={loading}
            />
          </motion.div>
        );
      
      default:
        return (
          <motion.div {...pageTransition}>
            <Dashboard 
              contents={contents}
              trendingInfo={trendingInfo}
              onRefresh={fetchTrendingInfo}
            />
          </motion.div>
        );
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh' }}>
        {/* Header */}
        <Header
          darkMode={darkMode}
          onDarkModeToggle={() => setDarkMode(!darkMode)}
          onSearch={handleSearch}
        />

        {/* Sidebar */}
        <SidebarNew
          activeTab={activeTab}
          onTabChange={setActiveTab}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main Content */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            bgcolor: 'background.default',
            minHeight: '100vh',
            pt: 8, // Account for header height
            ml: sidebarOpen && !isMobile ? 0 : 0,
          }}
        >
          <AnimatePresence mode="wait">
            {renderContent()}
          </AnimatePresence>
        </Box>

        {/* Floating Action Button */}
        <Zoom in={activeTab !== 'create'}>
          <Fab
            color="primary"
            sx={{
              position: 'fixed',
              bottom: 24,
              right: 24,
              zIndex: 1000,
            }}
            onClick={() => setActiveTab('create')}
          >
            <Add />
          </Fab>
        </Zoom>

        {/* AI Assistant FAB */}
        <Zoom in={true}>
          <Fab
            color="secondary"
            sx={{
              position: 'fixed',
              bottom: 24,
              right: 96,
              zIndex: 1000,
            }}
            onClick={() => showNotification('AI Assistant coming soon!', 'info')}
          >
            <SmartToy />
          </Fab>
        </Zoom>

        {/* Notifications */}
        <Snackbar
          open={notification.open}
          autoHideDuration={4000}
          onClose={() => setNotification({ ...notification, open: false })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        >
          <Alert
            onClose={() => setNotification({ ...notification, open: false })}
            severity={notification.severity}
            variant="filled"
            sx={{ width: '100%' }}
          >
            {notification.message}
          </Alert>
        </Snackbar>
      </Box>
    </ThemeProvider>
  );
}

export default App;