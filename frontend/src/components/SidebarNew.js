import { useState } from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Avatar,
  Divider,
  Chip,
  IconButton,
  Collapse,
  Badge
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Create,
  AutoAwesome,
  TrendingUp,
  LibraryBooks,
  Analytics,
  Schedule,
  Settings,
  Help,
  ExpandLess,
  ExpandMore,
  Campaign,
  Psychology,
  Timeline,
  Speed,
  Extension,
  SmartToy
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const DRAWER_WIDTH = 280;

const SidebarNew = ({ activeTab, onTabChange, open }) => {
  const [expandedItems, setExpandedItems] = useState({});

  const handleExpandClick = (item) => {
    setExpandedItems(prev => ({
      ...prev,
      [item]: !prev[item]
    }));
  };

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <DashboardIcon />,
      badge: null
    },
    {
      id: 'create',
      label: 'Create Content',
      icon: <Create />,
      badge: null
    },
    {
      id: 'enhance',
      label: 'AI Enhancement',
      icon: <AutoAwesome />,
      badge: 'AI'
    },
    {
      id: 'optimize',
      label: 'AI Optimization',
      icon: <TrendingUp />,
      badge: 'AI'
    },
    {
      id: 'library',
      label: 'Content Library',
      icon: <LibraryBooks />,
      badge: null
    },
    {
      id: 'trending',
      label: 'Trending Hashtags',
      icon: <Timeline />,
      badge: 'Live'
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: <Analytics />,
      expandable: true,
      children: [
        { id: 'performance', label: 'Performance', icon: <Speed /> },
        { id: 'engagement', label: 'Engagement', icon: <Psychology /> },
        { id: 'reach', label: 'Reach & Impressions', icon: <Campaign /> }
      ]
    },
    {
      id: 'scheduler',
      label: 'Scheduler',
      icon: <Schedule />,
      badge: null
    }
  ];

  const aiTools = [
    { id: 'sentiment', label: 'Sentiment Analysis', icon: <Psychology /> },
    { id: 'hashtag-ai', label: 'Smart Hashtags', icon: <SmartToy /> },
    { id: 'time-ai', label: 'Optimal Timing', icon: <Schedule /> },
    { id: 'content-ai', label: 'Content Enhancer', icon: <AutoAwesome /> }
  ];

  const settings = [
    { id: 'preferences', label: 'Preferences', icon: <Settings /> },
    { id: 'integrations', label: 'Integrations', icon: <Extension /> },
    { id: 'help', label: 'Help & Support', icon: <Help /> }
  ];

  const MenuItem = ({ item, level = 0 }) => (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2, delay: level * 0.05 }}
    >
      <ListItem disablePadding sx={{ pl: level * 2 }}>
        <ListItemButton
          selected={activeTab === item.id}
          onClick={() => {
            if (item.expandable) {
              handleExpandClick(item.id);
            } else {
              onTabChange(item.id);
            }
          }}
          sx={{
            borderRadius: 2,
            mx: 1,
            mb: 0.5,
            '&.Mui-selected': {
              bgcolor: 'primary.main',
              color: 'white',
              '&:hover': {
                bgcolor: 'primary.dark',
              },
              '& .MuiListItemIcon-root': {
                color: 'white',
              }
            },
            '&:hover': {
              bgcolor: 'action.hover',
            }
          }}
        >
          <ListItemIcon sx={{ minWidth: 40 }}>
            {item.badge ? (
              <Badge
                badgeContent={item.badge}
                color={item.badge === 'AI' ? 'secondary' : 'primary'}
                sx={{
                  '& .MuiBadge-badge': {
                    fontSize: '0.6rem',
                    height: 16,
                    minWidth: 16
                  }
                }}
              >
                {item.icon}
              </Badge>
            ) : (
              item.icon
            )}
          </ListItemIcon>
          <ListItemText 
            primary={item.label}
            primaryTypographyProps={{
              fontSize: '0.875rem',
              fontWeight: activeTab === item.id ? 600 : 400
            }}
          />
          {item.expandable && (
            <IconButton size="small">
              {expandedItems[item.id] ? <ExpandLess /> : <ExpandMore />}
            </IconButton>
          )}
        </ListItemButton>
      </ListItem>
      
      {item.expandable && (
        <Collapse in={expandedItems[item.id]} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {item.children?.map((child) => (
              <MenuItem key={child.id} item={child} level={1} />
            ))}
          </List>
        </Collapse>
      )}
    </motion.div>
  );

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Box sx={{ p: 3, borderBottom: 1, borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar
            sx={{
              bgcolor: 'primary.main',
              width: 40,
              height: 40,
              mr: 2
            }}
          >
            🚀
          </Avatar>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
              Social AI
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Smart Scheduler
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Main Navigation */}
      <Box sx={{ flex: 1, overflow: 'auto', py: 1 }}>
        <Typography
          variant="overline"
          sx={{
            px: 3,
            py: 1,
            display: 'block',
            fontWeight: 600,
            color: 'text.secondary',
            fontSize: '0.75rem'
          }}
        >
          Main
        </Typography>
        
        <List>
          {menuItems.map((item) => (
            <MenuItem key={item.id} item={item} />
          ))}
        </List>

        <Divider sx={{ my: 2 }} />

        {/* AI Tools Section */}
        <Typography
          variant="overline"
          sx={{
            px: 3,
            py: 1,
            display: 'block',
            fontWeight: 600,
            color: 'text.secondary',
            fontSize: '0.75rem'
          }}
        >
          AI Tools
        </Typography>
        
        <List>
          {aiTools.map((item) => (
            <MenuItem key={item.id} item={item} />
          ))}
        </List>

        <Divider sx={{ my: 2 }} />

        {/* Settings Section */}
        <Typography
          variant="overline"
          sx={{
            px: 3,
            py: 1,
            display: 'block',
            fontWeight: 600,
            color: 'text.secondary',
            fontSize: '0.75rem'
          }}
        >
          Settings
        </Typography>
        
        <List>
          {settings.map((item) => (
            <MenuItem key={item.id} item={item} />
          ))}
        </List>
      </Box>

      {/* Footer */}
      <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Chip
            label="AI Powered"
            color="secondary"
            size="small"
            icon={<SmartToy />}
          />
        </Box>
        
        <Typography variant="caption" color="text.secondary">
          v2.1.0 • Last updated: Jan 2025
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Drawer
      variant="permanent"
      open={open}
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
          borderRight: 1,
          borderColor: 'divider',
          bgcolor: 'background.paper'
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
};

export default SidebarNew;