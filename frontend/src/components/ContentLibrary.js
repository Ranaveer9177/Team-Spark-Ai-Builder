import { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Button,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  Paper,
  Divider
} from '@mui/material';
import {
  LibraryBooks,
  Search,
  FilterList,
  MoreVert,
  Edit,
  Delete,
  Share,
  Schedule,
  Visibility,
  TrendingUp,
  Psychology
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const ContentLibrary = ({ contents, onRefresh }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPlatform, setFilterPlatform] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const filteredContents = contents.filter(content => {
    const matchesSearch = content.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         content.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPlatform = filterPlatform === 'all' || 
                           (content.platforms && content.platforms.includes(filterPlatform));
    const matchesCategory = filterCategory === 'all' || content.category === filterCategory;
    
    return matchesSearch && matchesPlatform && matchesCategory;
  });

  const getPlatformIcon = (platform) => {
    const icons = {
      instagram: '📷',
      twitter: '🐦',
      facebook: '📘',
      linkedin: '💼',
      youtube: '📺'
    };
    return icons[platform] || '📱';
  };

  const getSentimentColor = (score) => {
    if (score > 0.7) return 'success';
    if (score > 0.4) return 'warning';
    return 'error';
  };

  return (
    <Box sx={{ p: 3 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <LibraryBooks sx={{ mr: 2, color: 'primary.main', fontSize: 32 }} />
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                📚 Content Library
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Manage and track your social media content performance
              </Typography>
            </Box>
          </Box>
          <Button
            variant="contained"
            onClick={onRefresh}
            startIcon={<TrendingUp />}
          >
            Refresh
          </Button>
        </Box>

        {/* Filters */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Grid container spacing={3} alignItems="center">
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  placeholder="Search content..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <FormControl fullWidth>
                  <InputLabel>Platform</InputLabel>
                  <Select
                    value={filterPlatform}
                    onChange={(e) => setFilterPlatform(e.target.value)}
                  >
                    <MenuItem value="all">All Platforms</MenuItem>
                    <MenuItem value="instagram">Instagram</MenuItem>
                    <MenuItem value="twitter">Twitter</MenuItem>
                    <MenuItem value="facebook">Facebook</MenuItem>
                    <MenuItem value="linkedin">LinkedIn</MenuItem>
                    <MenuItem value="youtube">YouTube</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={3}>
                <FormControl fullWidth>
                  <InputLabel>Category</InputLabel>
                  <Select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                  >
                    <MenuItem value="all">All Categories</MenuItem>
                    <MenuItem value="general">General</MenuItem>
                    <MenuItem value="business">Business</MenuItem>
                    <MenuItem value="lifestyle">Lifestyle</MenuItem>
                    <MenuItem value="tech">Technology</MenuItem>
                    <MenuItem value="art">Art & Design</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={2}>
                <Button
                  variant="outlined"
                  startIcon={<FilterList />}
                  fullWidth
                >
                  More Filters
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Content Grid */}
        {filteredContents.length > 0 ? (
          <Grid container spacing={3}>
            {filteredContents.map((content, index) => (
              <Grid item xs={12} md={6} lg={4} key={content.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card sx={{ height: '100%', position: 'relative' }}>
                    <CardContent>
                      {/* Header */}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Typography variant="h6" sx={{ fontWeight: 600, flex: 1, mr: 1 }}>
                          {content.title}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={handleMenuClick}
                        >
                          <MoreVert />
                        </IconButton>
                      </Box>

                      {/* Content Preview */}
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2, minHeight: 60 }}>
                        {content.content.length > 120 
                          ? `${content.content.substring(0, 120)}...` 
                          : content.content
                        }
                      </Typography>

                      {/* Platforms */}
                      {content.platforms && (
                        <Box sx={{ mb: 2 }}>
                          <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
                            Platforms:
                          </Typography>
                          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                            {content.platforms.map((platform) => (
                              <Chip
                                key={platform}
                                label={platform}
                                size="small"
                                icon={<span>{getPlatformIcon(platform)}</span>}
                                variant="outlined"
                              />
                            ))}
                          </Box>
                        </Box>
                      )}

                      {/* Metrics */}
                      <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                        {content.sentiment_score && (
                          <Chip
                            label={`${(content.sentiment_score * 100).toFixed(0)}% sentiment`}
                            color={getSentimentColor(content.sentiment_score)}
                            size="small"
                            icon={<Psychology />}
                          />
                        )}
                        {content.reach_predictions && (
                          <Chip
                            label={`${Object.values(content.reach_predictions)[0]?.reach || 0} reach`}
                            size="small"
                            icon={<Visibility />}
                            variant="outlined"
                          />
                        )}
                      </Box>

                      {/* Hashtags */}
                      {content.hashtags && content.hashtags.length > 0 && (
                        <Box>
                          <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
                            Hashtags:
                          </Typography>
                          <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                            {content.hashtags.slice(0, 4).map((hashtag, index) => (
                              <Chip
                                key={index}
                                label={hashtag}
                                size="small"
                                variant="outlined"
                                color="primary"
                              />
                            ))}
                            {content.hashtags.length > 4 && (
                              <Chip
                                label={`+${content.hashtags.length - 4}`}
                                size="small"
                                variant="outlined"
                              />
                            )}
                          </Box>
                        </Box>
                      )}

                      {/* Footer */}
                      <Divider sx={{ my: 2 }} />
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="caption" color="text.secondary">
                          Created: {new Date().toLocaleDateString()}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <IconButton size="small">
                            <Edit fontSize="small" />
                          </IconButton>
                          <IconButton size="small">
                            <Share fontSize="small" />
                          </IconButton>
                          <IconButton size="small">
                            <Schedule fontSize="small" />
                          </IconButton>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Paper sx={{ p: 8, textAlign: 'center' }}>
            <LibraryBooks sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              {contents.length === 0 ? 'No content yet' : 'No content matches your filters'}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              {contents.length === 0 
                ? 'Create your first optimized post to get started!'
                : 'Try adjusting your search terms or filters.'
              }
            </Typography>
            {contents.length === 0 && (
              <Button variant="contained" href="#create">
                Create Content
              </Button>
            )}
          </Paper>
        )}

        {/* Context Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
        >
          <MenuItem onClick={handleMenuClose}>
            <Edit sx={{ mr: 1 }} />
            Edit Content
          </MenuItem>
          <MenuItem onClick={handleMenuClose}>
            <TrendingUp sx={{ mr: 1 }} />
            View Analytics
          </MenuItem>
          <MenuItem onClick={handleMenuClose}>
            <Schedule sx={{ mr: 1 }} />
            Reschedule
          </MenuItem>
          <MenuItem onClick={handleMenuClose}>
            <Share sx={{ mr: 1 }} />
            Share
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleMenuClose} sx={{ color: 'error.main' }}>
            <Delete sx={{ mr: 1 }} />
            Delete
          </MenuItem>
        </Menu>
      </motion.div>
    </Box>
  );
};

export default ContentLibrary;