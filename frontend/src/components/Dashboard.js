import { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  LinearProgress,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Button,
  Alert
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  Visibility,
  ThumbUp,
  Campaign,
  MoreVert,
  Refresh,
  Download,
  FilterList,
  Psychology
} from '@mui/icons-material';
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { motion } from 'framer-motion';

const Dashboard = ({ contents, trendingInfo, onRefresh }) => {
  const [timeRange, setTimeRange] = useState('7d');
  const [anchorEl, setAnchorEl] = useState(null);
  const [loading, setLoading] = useState(false);

  // Mock analytics data - in real app, fetch from API
  const analyticsData = {
    overview: {
      totalPosts: contents.length,
      totalReach: 12500,
      totalEngagement: 1850,
      avgSentiment: 0.78,
      growthRate: 15.3
    },
    platformStats: [
      { platform: 'Instagram', posts: 45, reach: 5200, engagement: 780, color: '#E4405F' },
      { platform: 'Twitter', posts: 38, reach: 3100, engagement: 420, color: '#1DA1F2' },
      { platform: 'LinkedIn', posts: 22, reach: 2800, engagement: 380, color: '#0077B5' },
      { platform: 'YouTube', posts: 15, reach: 1400, engagement: 270, color: '#FF0000' }
    ],
    engagementTrend: [
      { date: '2025-01-18', likes: 120, comments: 25, shares: 15, reach: 850 },
      { date: '2025-01-19', likes: 145, comments: 32, shares: 18, reach: 920 },
      { date: '2025-01-20', likes: 180, comments: 28, shares: 22, reach: 1100 },
      { date: '2025-01-21', likes: 165, comments: 35, shares: 20, reach: 980 },
      { date: '2025-01-22', likes: 200, comments: 42, shares: 28, reach: 1250 },
      { date: '2025-01-23', likes: 220, comments: 38, shares: 25, reach: 1180 },
      { date: '2025-01-24', likes: 195, comments: 45, shares: 30, reach: 1320 }
    ],
    sentimentDistribution: [
      { name: 'Positive', value: 65, color: '#4CAF50' },
      { name: 'Neutral', value: 25, color: '#FF9800' },
      { name: 'Negative', value: 10, color: '#F44336' }
    ],
    topPerformingContent: [
      {
        id: 1,
        title: "5 Business Growth Strategies That Actually Work",
        platform: "LinkedIn",
        reach: 2500,
        engagement: 380,
        sentiment: 0.85,
        date: "2025-01-23"
      },
      {
        id: 2,
        title: "Behind the Scenes: Building Our AI Platform",
        platform: "Instagram",
        reach: 1800,
        engagement: 290,
        sentiment: 0.78,
        date: "2025-01-22"
      },
      {
        id: 3,
        title: "Quick Tips for Social Media Success",
        platform: "Twitter",
        reach: 1200,
        engagement: 185,
        sentiment: 0.72,
        date: "2025-01-21"
      }
    ]
  };

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleRefresh = async () => {
    setLoading(true);
    await onRefresh();
    setTimeout(() => setLoading(false), 1000);
  };

  const MetricCard = ({ title, value, change, icon, color, subtitle }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card sx={{ height: '100%', position: 'relative', overflow: 'visible' }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Avatar sx={{ bgcolor: color, mr: 2 }}>
              {icon}
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
                {value}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {title}
              </Typography>
            </Box>
          </Box>
          
          {subtitle && (
            <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
              {subtitle}
            </Typography>
          )}
          
          {change && (
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              {change > 0 ? (
                <TrendingUp sx={{ color: 'success.main', mr: 0.5, fontSize: 16 }} />
              ) : (
                <TrendingDown sx={{ color: 'error.main', mr: 0.5, fontSize: 16 }} />
              )}
              <Typography
                variant="caption"
                sx={{
                  color: change > 0 ? 'success.main' : 'error.main',
                  fontWeight: 600
                }}
              >
                {Math.abs(change)}% vs last period
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );

  const PlatformCard = ({ platform }) => (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              bgcolor: platform.color,
              mr: 2
            }}
          />
          <Typography variant="h6" sx={{ flex: 1 }}>
            {platform.platform}
          </Typography>
          <Typography variant="h6" color="primary">
            {platform.posts}
          </Typography>
        </Box>
        
        <Grid container spacing={2}>
          <Grid item xs={4}>
            <Typography variant="caption" color="text.secondary">
              Reach
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {platform.reach.toLocaleString()}
            </Typography>
          </Grid>
          <Grid item xs={4}>
            <Typography variant="caption" color="text.secondary">
              Engagement
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {platform.engagement}
            </Typography>
          </Grid>
          <Grid item xs={4}>
            <Typography variant="caption" color="text.secondary">
              Rate
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {((platform.engagement / platform.reach) * 100).toFixed(1)}%
            </Typography>
          </Grid>
        </Grid>
        
        <LinearProgress
          variant="determinate"
          value={(platform.engagement / platform.reach) * 100}
          sx={{
            mt: 2,
            height: 6,
            borderRadius: 3,
            bgcolor: 'grey.200',
            '& .MuiLinearProgress-bar': {
              bgcolor: platform.color,
              borderRadius: 3
            }
          }}
        />
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
            📊 Analytics Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Track your social media performance and AI optimization insights
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<FilterList />}
            onClick={handleMenuClick}
          >
            {timeRange === '7d' ? 'Last 7 days' : timeRange === '30d' ? 'Last 30 days' : 'Last 90 days'}
          </Button>
          
          <Button
            variant="contained"
            startIcon={loading ? null : <Refresh />}
            onClick={handleRefresh}
            disabled={loading}
          >
            {loading ? 'Refreshing...' : 'Refresh'}
          </Button>
          
          <IconButton onClick={handleMenuClick}>
            <MoreVert />
          </IconButton>
        </Box>
      </Box>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => { setTimeRange('7d'); handleMenuClose(); }}>Last 7 days</MenuItem>
        <MenuItem onClick={() => { setTimeRange('30d'); handleMenuClose(); }}>Last 30 days</MenuItem>
        <MenuItem onClick={() => { setTimeRange('90d'); handleMenuClose(); }}>Last 90 days</MenuItem>
        <Divider />
        <MenuItem onClick={handleMenuClose}>
          <Download sx={{ mr: 1 }} /> Export Data
        </MenuItem>
      </Menu>

      {/* Key Metrics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Total Posts"
            value={analyticsData.overview.totalPosts}
            change={12.5}
            icon={<Campaign />}
            color="primary.main"
            subtitle="Content created this period"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Total Reach"
            value={analyticsData.overview.totalReach.toLocaleString()}
            change={15.3}
            icon={<Visibility />}
            color="success.main"
            subtitle="People reached across platforms"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Engagement"
            value={analyticsData.overview.totalEngagement.toLocaleString()}
            change={8.7}
            icon={<ThumbUp />}
            color="info.main"
            subtitle="Likes, comments, shares"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Avg Sentiment"
            value={`${(analyticsData.overview.avgSentiment * 100).toFixed(0)}%`}
            change={5.2}
            icon={<Psychology />}
            color="warning.main"
            subtitle="AI sentiment analysis score"
          />
        </Grid>
      </Grid>

      {/* Charts Row */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Engagement Trend */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  📈 Engagement Trends
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Chip label="Likes" size="small" sx={{ bgcolor: '#4CAF50', color: 'white' }} />
                  <Chip label="Comments" size="small" sx={{ bgcolor: '#2196F3', color: 'white' }} />
                  <Chip label="Shares" size="small" sx={{ bgcolor: '#FF9800', color: 'white' }} />
                </Box>
              </Box>
              
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={analyticsData.engagementTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="date" 
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e0e0e0',
                      borderRadius: 8,
                      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                    }}
                  />
                  <Area type="monotone" dataKey="likes" stackId="1" stroke="#4CAF50" fill="#4CAF50" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="comments" stackId="1" stroke="#2196F3" fill="#2196F3" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="shares" stackId="1" stroke="#FF9800" fill="#FF9800" fillOpacity={0.6} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Sentiment Distribution */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                🎭 Sentiment Analysis
              </Typography>
              
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={analyticsData.sentimentDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {analyticsData.sentimentDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              
              <Box sx={{ mt: 2 }}>
                {analyticsData.sentimentDistribution.map((item) => (
                  <Box key={item.name} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Box
                      sx={{
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        bgcolor: item.color,
                        mr: 2
                      }}
                    />
                    <Typography variant="body2" sx={{ flex: 1 }}>
                      {item.name}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {item.value}%
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Platform Performance & Top Content */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Platform Performance */}
        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                📱 Platform Performance
              </Typography>
              
              {analyticsData.platformStats.map((platform) => (
                <PlatformCard key={platform.platform} platform={platform} />
              ))}
            </CardContent>
          </Card>
        </Grid>

        {/* Top Performing Content */}
        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                🏆 Top Performing Content
              </Typography>
              
              <List>
                {analyticsData.topPerformingContent.map((content, index) => (
                  <ListItem key={content.id} sx={{ px: 0 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'primary.main' }}>
                        {index + 1}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {content.title}
                        </Typography>
                      }
                      secondary={
                        <Box sx={{ mt: 1 }}>
                          <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                            <Chip label={content.platform} size="small" />
                            <Chip 
                              label={`${(content.sentiment * 100).toFixed(0)}% sentiment`} 
                              size="small" 
                              color="success"
                            />
                          </Box>
                          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <Visibility sx={{ fontSize: 16, mr: 0.5, color: 'text.secondary' }} />
                              <Typography variant="caption">
                                {content.reach.toLocaleString()}
                              </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <ThumbUp sx={{ fontSize: 16, mr: 0.5, color: 'text.secondary' }} />
                              <Typography variant="caption">
                                {content.engagement}
                              </Typography>
                            </Box>
                          </Box>
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* AI Insights */}
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
            🤖 AI Insights & Recommendations
          </Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Alert severity="success" sx={{ mb: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Optimal Posting Time
                </Typography>
                <Typography variant="body2">
                  Your content performs 23% better when posted between 7-9 PM on weekdays.
                </Typography>
              </Alert>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Alert severity="info" sx={{ mb: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Content Strategy
                </Typography>
                <Typography variant="body2">
                  Educational content generates 35% more engagement than promotional posts.
                </Typography>
              </Alert>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Alert severity="warning" sx={{ mb: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Hashtag Optimization
                </Typography>
                <Typography variant="body2">
                  Using 5-7 hashtags increases reach by 12% compared to fewer hashtags.
                </Typography>
              </Alert>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Dashboard;