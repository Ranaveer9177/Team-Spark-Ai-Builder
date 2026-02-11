import { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Button,
  Paper,
  IconButton,
  Tooltip,
  Alert,
  LinearProgress,
  Tab,
  Tabs,
  Badge
} from '@mui/material';
import {
  Timeline,
  Refresh,
  TrendingUp,
  ContentCopy,
  Star,
  Schedule,
  Psychology,
  Campaign,
  Palette,
  FitnessCenter,
  Restaurant,
  Flight
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const TrendingHashtags = ({ trendingInfo, onRefresh, loading }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [copiedHashtag, setCopiedHashtag] = useState(null);

  const categoryIcons = {
    general: <Star />,
    business: <Campaign />,
    lifestyle: <Psychology />,
    tech: <Timeline />,
    art: <Palette />,
    fitness: <FitnessCenter />,
    food: <Restaurant />,
    travel: <Flight />
  };

  const handleCopyHashtag = (hashtag) => {
    navigator.clipboard.writeText(hashtag);
    setCopiedHashtag(hashtag);
    setTimeout(() => setCopiedHashtag(null), 2000);
  };

  const isTimeBasedHashtag = (hashtag) => {
    return hashtag.includes('2025') || 
           hashtag.includes('monday') || hashtag.includes('tuesday') || 
           hashtag.includes('wednesday') || hashtag.includes('thursday') || 
           hashtag.includes('friday') || hashtag.includes('saturday') || 
           hashtag.includes('sunday') || hashtag.includes('january');
  };

  const getHashtagsForCategory = (category) => {
    if (!trendingInfo?.trending_hashtags) return [];
    if (category === 'all') {
      return Object.entries(trendingInfo.trending_hashtags).flatMap(([cat, hashtags]) =>
        hashtags.map(hashtag => ({ hashtag, category: cat }))
      );
    }
    return (trendingInfo.trending_hashtags[category] || []).map(hashtag => ({ hashtag, category }));
  };

  const categories = trendingInfo?.trending_hashtags ? Object.keys(trendingInfo.trending_hashtags) : [];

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
            <Timeline sx={{ mr: 2, color: 'primary.main', fontSize: 32 }} />
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                🔥 Trending Hashtags
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Real-time hashtag trends updated every 6 hours
              </Typography>
            </Box>
          </Box>
          <Button
            variant="contained"
            onClick={onRefresh}
            disabled={loading}
            startIcon={loading ? null : <Refresh />}
            sx={{ minWidth: 140 }}
          >
            {loading ? 'Refreshing...' : 'Refresh Trends'}
          </Button>
        </Box>

        {/* Status Card */}
        {trendingInfo && (
          <Card sx={{ mb: 4, bgcolor: 'primary.50', border: 1, borderColor: 'primary.200' }}>
            <CardContent>
              <Grid container spacing={3} alignItems="center">
                <Grid item xs={12} md={4}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Schedule sx={{ mr: 2, color: 'primary.main' }} />
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        Last Updated
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {new Date(trendingInfo.last_updated).toLocaleString()}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <TrendingUp sx={{ mr: 2, color: 'success.main' }} />
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        Update Frequency
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {trendingInfo.update_frequency}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Star sx={{ mr: 2, color: 'warning.main' }} />
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        Total Hashtags
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {Object.values(trendingInfo.trending_hashtags).flat().length} trending tags
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        )}

        {loading && (
          <Box sx={{ mb: 4 }}>
            <LinearProgress />
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1, textAlign: 'center' }}>
              Updating trending hashtags...
            </Typography>
          </Box>
        )}

        {copiedHashtag && (
          <Alert severity="success" sx={{ mb: 3 }}>
            Copied "{copiedHashtag}" to clipboard!
          </Alert>
        )}

        {/* Category Tabs */}
        <Card sx={{ mb: 4 }}>
          <Tabs
            value={selectedCategory}
            onChange={(e, newValue) => setSelectedCategory(newValue)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{ borderBottom: 1, borderColor: 'divider' }}
          >
            <Tab
              label="All Categories"
              value="all"
              icon={<Badge badgeContent={Object.values(trendingInfo?.trending_hashtags || {}).flat().length} color="primary" />}
            />
            {categories.map((category) => (
              <Tab
                key={category}
                label={category.charAt(0).toUpperCase() + category.slice(1)}
                value={category}
                icon={categoryIcons[category] || <Star />}
                iconPosition="start"
              />
            ))}
          </Tabs>
        </Card>

        {/* Hashtags Grid */}
        {trendingInfo ? (
          <Grid container spacing={3}>
            {categories.length > 0 ? (
              getHashtagsForCategory(selectedCategory).map(({ hashtag, category }, index) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={`${category}-${hashtag}-${index}`}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                  >
                    <Paper
                      sx={{
                        p: 2,
                        textAlign: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        border: isTimeBasedHashtag(hashtag) ? 2 : 1,
                        borderColor: isTimeBasedHashtag(hashtag) ? 'success.main' : 'divider',
                        bgcolor: isTimeBasedHashtag(hashtag) ? 'success.50' : 'background.paper',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: 4,
                          bgcolor: 'action.hover'
                        }
                      }}
                      onClick={() => handleCopyHashtag(hashtag)}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Chip
                          label={category}
                          size="small"
                          color="primary"
                          variant="outlined"
                        />
                        {isTimeBasedHashtag(hashtag) && (
                          <Tooltip title="Time-based trending hashtag">
                            <TrendingUp color="success" fontSize="small" />
                          </Tooltip>
                        )}
                      </Box>
                      
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 600,
                          color: isTimeBasedHashtag(hashtag) ? 'success.main' : 'primary.main',
                          mb: 1
                        }}
                      >
                        {hashtag}
                      </Typography>
                      
                      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                        <Tooltip title="Copy to clipboard">
                          <IconButton size="small" color="primary">
                            <ContentCopy fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </Paper>
                  </motion.div>
                </Grid>
              ))
            ) : (
              <Grid item xs={12}>
                <Paper sx={{ p: 8, textAlign: 'center' }}>
                  <Timeline sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    No trending hashtags available
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    Click refresh to load the latest trending hashtags.
                  </Typography>
                  <Button variant="contained" onClick={onRefresh} startIcon={<Refresh />}>
                    Load Trending Hashtags
                  </Button>
                </Paper>
              </Grid>
            )}
          </Grid>
        ) : (
          <Paper sx={{ p: 8, textAlign: 'center' }}>
            <Timeline sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              Loading trending hashtags...
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Please wait while we fetch the latest trending data.
            </Typography>
            <LinearProgress sx={{ maxWidth: 300, mx: 'auto' }} />
          </Paper>
        )}

        {/* Tips Card */}
        <Card sx={{ mt: 4, bgcolor: 'info.50', border: 1, borderColor: 'info.200' }}>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, display: 'flex', alignItems: 'center' }}>
              <Psychology sx={{ mr: 1 }} />
              💡 Hashtag Tips
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • <strong>Time-based hashtags</strong> (highlighted in green) are currently trending
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • Use 5-7 hashtags for optimal reach on most platforms
                </Typography>
                <Typography variant="body2">
                  • Mix popular and niche hashtags for better engagement
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • Click any hashtag to copy it to your clipboard
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • Hashtags refresh automatically every 6 hours
                </Typography>
                <Typography variant="body2">
                  • Category-specific hashtags perform better than generic ones
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </motion.div>
    </Box>
  );
};

export default TrendingHashtags;