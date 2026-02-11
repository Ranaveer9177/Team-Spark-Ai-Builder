import {
  Card,
  CardContent,
  Typography,
  Box,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  FormGroup,
  FormLabel,
  Tooltip,
  LinearProgress,
  Chip,
  Alert
} from '@mui/material';
import {
  AutoFixHigh,
  TrendingUp,
  SmartToy,
  Schedule,
  Campaign
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const ContentCreator = ({
  newContent,
  setNewContent,
  platforms,
  categories,
  onSubmit,
  onEnhance,
  onOptimize,
  onPlatformChange,
  loading,
  enhanceLoading,
  selectedTitleSuggestion,
  selectedContentSuggestion
}) => {
  const contentLength = newContent.content.length;
  const titleLength = newContent.title.length;
  
  const getContentLengthColor = () => {
    if (contentLength < 50) return 'error';
    if (contentLength < 100) return 'warning';
    if (contentLength > 500) return 'warning';
    return 'success';
  };

  const getTitleLengthColor = () => {
    if (titleLength < 10) return 'error';
    if (titleLength < 20) return 'warning';
    if (titleLength > 100) return 'warning';
    return 'success';
  };

  return (
    <Box sx={{ p: 3 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card sx={{ maxWidth: 1200, mx: 'auto' }}>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
              <AutoFixHigh sx={{ mr: 2, color: 'primary.main', fontSize: 32 }} />
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                  Create New Content
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Let AI help you create engaging content optimized for multiple platforms
                </Typography>
              </Box>
            </Box>

            {/* Progress Indicator */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="subtitle2" gutterBottom>
                Content Creation Progress
              </Typography>
              <LinearProgress
                variant="determinate"
                value={
                  (newContent.title ? 25 : 0) +
                  (newContent.content ? 25 : 0) +
                  (newContent.platforms.length > 0 ? 25 : 0) +
                  (newContent.category !== 'general' ? 25 : 0)
                }
                sx={{ height: 8, borderRadius: 4, mb: 1 }}
              />
              <Typography variant="caption" color="text.secondary">
                {Math.round(
                  (newContent.title ? 25 : 0) +
                  (newContent.content ? 25 : 0) +
                  (newContent.platforms.length > 0 ? 25 : 0) +
                  (newContent.category !== 'general' ? 25 : 0)
                )}% Complete
              </Typography>
            </Box>

            <Box component="form" onSubmit={onSubmit}>
              <Grid container spacing={4}>
                {/* Left Column - Content Input */}
                <Grid item xs={12} lg={8}>
                  <Box sx={{ mb: 3 }}>
                    <TextField
                      fullWidth
                      label="Content Title"
                      value={newContent.title}
                      onChange={(e) => setNewContent({ ...newContent, title: e.target.value })}
                      required
                      helperText={
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span>Enter a compelling title that grabs attention</span>
                          <Chip
                            label={`${titleLength}/100`}
                            size="small"
                            color={getTitleLengthColor()}
                            variant="outlined"
                          />
                        </Box>
                      }
                      InputProps={{
                        endAdornment: selectedTitleSuggestion && (
                          <Tooltip title="AI-enhanced title applied">
                            <SmartToy color="success" />
                          </Tooltip>
                        )
                      }}
                      sx={{ mb: 3 }}
                    />

                    <TextField
                      fullWidth
                      label="Content Description"
                      multiline
                      rows={6}
                      value={newContent.content}
                      onChange={(e) => setNewContent({ ...newContent, content: e.target.value })}
                      required
                      helperText={
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span>Describe your content - AI will optimize it for each platform</span>
                          <Chip
                            label={`${contentLength}/500`}
                            size="small"
                            color={getContentLengthColor()}
                            variant="outlined"
                          />
                        </Box>
                      }
                      InputProps={{
                        endAdornment: selectedContentSuggestion && (
                          <Tooltip title="AI-enhanced content applied">
                            <SmartToy color="success" />
                          </Tooltip>
                        )
                      }}
                    />
                  </Box>

                  {/* AI Enhancement Alert */}
                  {(selectedTitleSuggestion || selectedContentSuggestion) && (
                    <Alert severity="success" sx={{ mb: 3 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        AI Enhancements Applied!
                      </Typography>
                      <Typography variant="body2">
                        {selectedTitleSuggestion && "✓ Enhanced title applied"}{" "}
                        {selectedContentSuggestion && "✓ Enhanced content applied"}
                      </Typography>
                    </Alert>
                  )}
                </Grid>

                {/* Right Column - Settings */}
                <Grid item xs={12} lg={4}>
                  <Card variant="outlined" sx={{ p: 3, mb: 3 }}>
                    <Typography variant="h6" sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
                      <Campaign sx={{ mr: 1 }} />
                      Platform Settings
                    </Typography>

                    <FormLabel component="legend" sx={{ mb: 2, fontWeight: 600 }}>
                      📱 Target Platforms:
                    </FormLabel>
                    <FormGroup sx={{ mb: 3 }}>
                      {platforms.map((platform) => (
                        <FormControlLabel
                          key={platform.id}
                          control={
                            <Checkbox
                              checked={newContent.platforms.includes(platform.id)}
                              onChange={() => onPlatformChange(platform.id)}
                              color="primary"
                            />
                          }
                          label={
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <span style={{ marginRight: 8, fontSize: '1.2rem' }}>
                                {platform.icon}
                              </span>
                              <Box>
                                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                  {platform.name}
                                </Typography>
                              </Box>
                            </Box>
                          }
                        />
                      ))}
                    </FormGroup>

                    <FormControl fullWidth sx={{ mb: 2 }}>
                      <InputLabel>📂 Content Category</InputLabel>
                      <Select
                        value={newContent.category}
                        onChange={(e) => setNewContent({ ...newContent, category: e.target.value })}
                      >
                        {categories.map((category) => (
                          <MenuItem key={category.id} value={category.id}>
                            {category.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>

                    <FormControl fullWidth>
                      <InputLabel>🎯 Content Type</InputLabel>
                      <Select
                        value={newContent.content_type}
                        onChange={(e) => setNewContent({ ...newContent, content_type: e.target.value })}
                      >
                        <MenuItem value="general">General</MenuItem>
                        <MenuItem value="educational">Educational</MenuItem>
                        <MenuItem value="entertainment">Entertainment</MenuItem>
                        <MenuItem value="promotional">Promotional</MenuItem>
                        <MenuItem value="news">News</MenuItem>
                      </Select>
                    </FormControl>
                  </Card>

                  {/* AI Features Card */}
                  <Card variant="outlined" sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
                      <SmartToy sx={{ mr: 1 }} />
                      AI Features
                    </Typography>

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <Button
                        variant="outlined"
                        onClick={onEnhance}
                        disabled={enhanceLoading || !newContent.title || !newContent.content}
                        startIcon={enhanceLoading ? null : <SmartToy />}
                        fullWidth
                        sx={{ py: 1.5 }}
                      >
                        {enhanceLoading ? 'Enhancing...' : '✨ AI Enhance'}
                      </Button>

                      <Button
                        variant="outlined"
                        onClick={onOptimize}
                        disabled={loading || !newContent.content}
                        startIcon={loading ? null : <TrendingUp />}
                        fullWidth
                        sx={{ py: 1.5 }}
                      >
                        {loading ? 'Optimizing...' : '🤖 AI Optimize'}
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        disabled={loading || !newContent.title || !newContent.content}
                        startIcon={<Schedule />}
                        fullWidth
                        sx={{ py: 1.5 }}
                      >
                        {loading ? 'Creating...' : '📅 Create & Schedule'}
                      </Button>
                    </Box>

                    {/* AI Tips */}
                    <Box sx={{ mt: 3, p: 2, bgcolor: 'action.hover', borderRadius: 2 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                        💡 AI Tips:
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        • Use AI Enhance for better titles and content structure<br/>
                        • AI Optimize adapts your content for each platform<br/>
                        • Longer content (100-300 chars) works better for optimization
                      </Typography>
                    </Box>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          </CardContent>
        </Card>
      </motion.div>
    </Box>
  );
};

export default ContentCreator;