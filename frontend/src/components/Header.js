import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Badge,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  ListItemIcon,
  ListItemText,
  Chip,
  TextField,
  InputAdornment,
  Tooltip
} from '@mui/material';
import {
  Search,
  Notifications,
  Settings,
  Logout,
  DarkMode,
  LightMode,
  Help,
  Feedback,
  Dashboard,
  TrendingUp,
  Schedule,
  AutoAwesome,
  SmartToy,
  Speed,
  Psychology,
  Campaign,
  Shield
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const Header = ({ darkMode, onDarkModeToggle, onSearch }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  const [searchValue, setSearchValue] = useState('');

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleNotificationMenuOpen = (event) => {
    setNotificationAnchor(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setNotificationAnchor(null);
  };

  const handleSearch = (event) => {
    if (event.key === 'Enter') {
      onSearch(searchValue);
    }
  };

  const notifications = [
    {
      id: 1,
      title: 'Content Performance Alert',
      message: 'Your Instagram post is performing 25% above average',
      time: '2 min ago',
      type: 'success',
      icon: <TrendingUp />
    },
    {
      id: 2,
      title: 'AI Enhancement Ready',
      message: 'New title suggestions available for your draft',
      time: '5 min ago',
      type: 'info',
      icon: <AutoAwesome />
    },
    {
      id: 3,
      title: 'Optimal Posting Time',
      message: 'Best time to post on LinkedIn is in 2 hours',
      time: '15 min ago',
      type: 'warning',
      icon: <Schedule />
    },
    {
      id: 4,
      title: 'Weekly Report Ready',
      message: 'Your social media analytics report is available',
      time: '1 hour ago',
      type: 'default',
      icon: <Dashboard />
    }
  ];

  const getNotificationColor = (type) => {
    switch (type) {
      case 'success': return 'success.main';
      case 'info': return 'info.main';
      case 'warning': return 'warning.main';
      case 'error': return 'error.main';
      default: return 'text.secondary';
    }
  };

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        zIndex: (theme) => theme.zIndex.drawer + 1,
        bgcolor: 'background.paper',
        color: 'text.primary',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        borderBottom: 1,
        borderColor: 'divider'
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', px: 3 }}>
        {/* Left Section */}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mr: 4 }}>
              <SmartToy sx={{ color: 'primary.main', mr: 1, fontSize: 28 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                Social AI
              </Typography>
            </Box>
          </motion.div>

          {/* Search Bar */}
          <TextField
            size="small"
            placeholder="Search content, analytics, or ask AI..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onKeyDown={handleSearch}
            sx={{
              width: 350,
              '& .MuiOutlinedInput-root': {
                bgcolor: 'action.hover',
                borderRadius: 3,
                '&:hover': {
                  bgcolor: 'action.selected',
                },
                '&.Mui-focused': {
                  bgcolor: 'background.paper',
                }
              }
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* Right Section */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* AI Status Indicator */}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Chip
              icon={<Psychology />}
              label="AI Active"
              color="success"
              variant="outlined"
              size="small"
              sx={{ mr: 2 }}
            />
          </motion.div>

          {/* Quick Actions */}
          <Tooltip title="Performance Dashboard">
            <IconButton>
              <Speed />
            </IconButton>
          </Tooltip>

          <Tooltip title="AI Enhancement">
            <IconButton>
              <AutoAwesome />
            </IconButton>
          </Tooltip>

          {/* Dark Mode Toggle */}
          <Tooltip title={darkMode ? 'Light Mode' : 'Dark Mode'}>
            <IconButton onClick={onDarkModeToggle}>
              {darkMode ? <LightMode /> : <DarkMode />}
            </IconButton>
          </Tooltip>

          {/* Notifications */}
          <Tooltip title="Notifications">
            <IconButton onClick={handleNotificationMenuOpen}>
              <Badge badgeContent={notifications.length} color="error">
                <Notifications />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* Profile Menu */}
          <Tooltip title="Profile">
            <IconButton onClick={handleProfileMenuOpen}>
              <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
                U
              </Avatar>
            </IconButton>
          </Tooltip>
        </Box>

        {/* Notifications Menu */}
        <Menu
          anchorEl={notificationAnchor}
          open={Boolean(notificationAnchor)}
          onClose={handleMenuClose}
          slotProps={{
            paper: { sx: { width: 360, maxHeight: 400 } }
          }}
        >
          <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Notifications
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {notifications.length} new notifications
            </Typography>
          </Box>
          
          {notifications.map((notification) => (
            <MenuItem key={notification.id} sx={{ py: 2, alignItems: 'flex-start' }}>
              <ListItemIcon sx={{ mt: 0.5 }}>
                <Box sx={{ color: getNotificationColor(notification.type) }}>
                  {notification.icon}
                </Box>
              </ListItemIcon>
              <ListItemText
                primary={notification.title}
                secondary={
                  <Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                      {notification.message}
                    </Typography>
                    <Typography variant="caption" color="text.disabled">
                      {notification.time}
                    </Typography>
                  </Box>
                }
              />
            </MenuItem>
          ))}
          
          <Divider />
          <MenuItem onClick={handleMenuClose}>
            <Typography variant="body2" color="primary" sx={{ textAlign: 'center', width: '100%' }}>
              View All Notifications
            </Typography>
          </MenuItem>
        </Menu>

        {/* Profile Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          slotProps={{
            paper: { sx: { width: 280 } }
          }}
        >
          {/* User Info */}
          <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Avatar sx={{ width: 48, height: 48, mr: 2, bgcolor: 'primary.main' }}>
                U
              </Avatar>
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  User
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Content Creator
                </Typography>
              </Box>
            </Box>
            
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Chip
                icon={<Campaign />}
                label="Creator"
                variant="outlined"
                size="small"
              />
            </Box>
          </Box>

          {/* Menu Items */}
          <MenuItem onClick={handleMenuClose}>
            <ListItemIcon>
              <Dashboard />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </MenuItem>
          
          <MenuItem onClick={handleMenuClose}>
            <ListItemIcon>
              <Settings />
            </ListItemIcon>
            <ListItemText primary="Preferences" />
          </MenuItem>
          
          <MenuItem onClick={handleMenuClose}>
            <ListItemIcon>
              <Shield />
            </ListItemIcon>
            <ListItemText primary="Privacy & Security" />
          </MenuItem>
          
          <Divider />
          
          <MenuItem onClick={handleMenuClose}>
            <ListItemIcon>
              <Help />
            </ListItemIcon>
            <ListItemText primary="Help & Support" />
          </MenuItem>
          
          <MenuItem onClick={handleMenuClose}>
            <ListItemIcon>
              <Feedback />
            </ListItemIcon>
            <ListItemText primary="Send Feedback" />
          </MenuItem>
          
          <Divider />
          
          <MenuItem onClick={handleMenuClose}>
            <ListItemIcon>
              <Logout />
            </ListItemIcon>
            <ListItemText primary="Sign Out" />
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Header;