import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Paper,
  Button,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  LinearProgress
} from '@mui/material';
import {
  TrendingUp,
  ExpandMore,
  AutoFixHigh,
  Visibility,
  ThumbUp,
  Comment,
  Share,
  Schedule,
  Psychology
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const OptimizationPanel = ({
  optimization,
  onRefreshHashtags,
  loading,
  onBackToCreate
}) => {
  if (!optimization) {
    return (
      <Box sx={{ p: 3 }}>
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 8 }}>
            <TrendingUp sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              AI Content Optimization
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Enter your content in the Create tab, then click "AI Optimize" to get platform-specific optimizations.
            </Typography>
            <Button 
              variant="outlined" 
              onClick={onBackToCreate}
              startIcon={<AutoFixHigh />}
            >
              Go to Create Content
            </Button>
          </CardContent>
        </Card>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
              <TrendingUp sx={{ mr: 2, color: 'primary.main', fontSize: 32 }} />
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                  🤖 AI Optimization Results
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Platform-specific optimizations and performance predictions
                </Typography>
              </Box>
            </Box>
            
            {/* Sentiment Analysis */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                <Psychology sx={{ mr: 1 }} />
                📊 Sentiment Analysis
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Chip
                  label={`Sentiment Score: ${(optimization.sentiment_score * 100).toFixed(0)}%`}
                  color={optimization.sentiment_score > 0.6 ? 'success' : optimization.sentiment_score > 0.4 ? 'warning' : 'error'}
                  sx={{ fontWeight: 600 }}
                />
                <LinearProgress 
                  variant="determinate" 
                  value={optimization.sentiment_score * 100} 
                  sx={{ flex: 1, height: 8, borderRadius: 4 }}
                  color={optimization.sentiment_score > 0.6 ? 'success' : optimization.sentiment_score > 0.4 ? 'warning' : 'error'}
                />
              </Box>
            </Box>

            {/* Platform-Optimized Content */}
            <Accordion defaultExpanded sx={{ mb: 2 }}>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6">📱 Platform-Optimized Content</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={3}>
                  {Object.entries(optimization.optimized_versions).map(([platform, data]) => (
                    <Grid item xs={12} md={6} key={platform}>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Paper sx={{ p: 3, height: '100%', border: 1, borderColor: 'divider' }}>
                          <Typography variant="h6" gutterBottom color="primary" sx={{ display: 'flex', alignItems: 'center' }}>
                            {data.platform}
                            <Chip 
                              label={data.within_optimal ? '✓ Optimal' : '⚠ Adjust'} 
                              color={data.within_optimal ? 'success' : 'warning'}
                              size="small"
                              sx={{ ml: 2 }}
                            />
                          </Typography>
                          <Paper sx={{ p: 2, bgcolor: 'grey.50', mb: 2, minHeight: 100 }}>
                            <Typography variant="body1">
                              {data.optimized_content}
                            </Typography>
                          </Paper>
                          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                            <Chip size="small" label={`${data.character_count} chars`} />
                            <Chip size="small" label={data.style_applied} variant="outlined" color="info" />
                            <Chip size="small" label={data.tone} variant="outlined" color="secondary" />
                          </Box>
                        </Paper>
                      </motion.div>
                    </Grid>
                  ))}
                </Grid>
              </AccordionDetails>
            </Accordion>

            {/* Best Posting Times */}
            <Accordion sx={{ mb: 2 }}>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center' }}>
                  <Schedule sx={{ mr: 1 }} />
                  ⏰ Best Posting Times
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                {Object.entries(optimization.best_times).map(([platform, times]) => (
                  <Box key={platform} sx={{ mb: 3 }}>
                    <Typography variant="h6" gutterBottom sx={{ textTransform: 'capitalize', color: 'primary.main' }}>
                      {platform}
                    </Typography>
                    <Grid container spacing={2}>
                      {times.slice(0, 3).map((time, index) => (
                        <Grid item xs={12} md={4} key={index}>
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                          >
                            <Paper sx={{ 
                              p: 2, 
                              textAlign: 'center', 
                              bgcolor: index === 0 ? 'success.50' : 'grey.50',
                              border: index === 0 ? 2 : 1,
                              borderColor: index === 0 ? 'success.main' : 'divider'
                            }}>
                              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                {time.day}
                              </Typography>
                              <Typography variant="h6" color="primary">
                                {time.time}
                              </Typography>
                              <Chip 
                                label={`${time.engagement_score}% engagement`} 
                                size="small" 
                                color={index === 0 ? 'success' : 'default'}
                              />
                            </Paper>
                          </motion.div>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                ))}
              </AccordionDetails>
            </Accordion>

            {/* Reach Predictions */}
            <Accordion sx={{ mb: 2 }}>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6">📈 Reach Predictions</Typography>
              </AccordionSummary>
              <AccordionDetails>
                {Object.entries(optimization.reach_predictions).map(([platform, metrics]) => (
                  <Box key={platform} sx={{ mb: 3 }}>
                    <Typography variant="h6" gutterBottom sx={{ textTransform: 'capitalize', color: 'primary.main' }}>
                      {platform}
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6} md={3}>
                        <Paper sx={{ p: 2, textAlign: 'center' }}>
                          <Visibility sx={{ fontSize: 32, color: 'primary.main', mb: 1 }} />
                          <Typography variant="h6">{metrics.reach.toLocaleString()}</Typography>
                          <Typography variant="caption">Reach</Typography>
                        </Paper>
                      </Grid>
                      <Grid item xs={6} md={3}>
                        <Paper sx={{ p: 2, textAlign: 'center' }}>
                          <ThumbUp sx={{ fontSize: 32, color: 'error.main', mb: 1 }} />
                          <Typography variant="h6">{metrics.likes}</Typography>
                          <Typography variant="caption">Likes</Typography>
                        </Paper>
                      </Grid>
                      <Grid item xs={6} md={3}>
                        <Paper sx={{ p: 2, textAlign: 'center' }}>
                          <Comment sx={{ fontSize: 32, color: 'info.main', mb: 1 }} />
                          <Typography variant="h6">{metrics.comments}</Typography>
                          <Typography variant="caption">Comments</Typography>
                        </Paper>
                      </Grid>
                      <Grid item xs={6} md={3}>
                        <Paper sx={{ p: 2, textAlign: 'center' }}>
                          <Share sx={{ fontSize: 32, color: 'success.main', mb: 1 }} />
                          <Typography variant="h6">{metrics.shares}</Typography>
                          <Typography variant="caption">Shares</Typography>
                        </Paper>
                      </Grid>
                    </Grid>
                  </Box>
                ))}
              </AccordionDetails>
            </Accordion>

            {/* Hashtags & Emojis */}
            <Accordion sx={{ mb: 2 }}>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6">#️⃣ Hashtags & Emojis</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Box sx={{ mb: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      Recommended Hashtags:
                    </Typography>
                    <Button 
                      size="small" 
                      onClick={onRefreshHashtags}
                      disabled={loading}
                      startIcon={<TrendingUp />}
                    >
                      🔄 Update Trends
                    </Button>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3 }}>
                    {optimization.hashtags.map((hashtag, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.2, delay: index * 0.05 }}
                      >
                        <Chip 
                          label={hashtag} 
                          size="small" 
                          color="primary"
                          variant={hashtag.includes('2025') || hashtag.includes('monday') || hashtag.includes('tuesday') || hashtag.includes('wednesday') || hashtag.includes('thursday') || hashtag.includes('friday') || hashtag.includes('saturday') || hashtag.includes('sunday') ? 'filled' : 'outlined'}
                        />
                      </motion.div>
                    ))}
                  </Box>
                </Box>
                
                <Box>
                  <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 600 }}>
                    Suggested Emojis:
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    {optimization.emojis.map((emoji, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, rotate: -180 }}
                        animate={{ opacity: 1, rotate: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        <Chip label={emoji} size="large" sx={{ fontSize: '1.2rem' }} />
                      </motion.div>
                    ))}
                  </Box>
                </Box>
              </AccordionDetails>
            </Accordion>

            {/* Call-to-Action Suggestions */}
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6">📢 Call-to-Action Suggestions</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  {optimization.cta_suggestions.map((cta, index) => (
                    <Grid item xs={12} md={6} key={index}>
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        <Paper sx={{ p: 2, bgcolor: 'primary.50', border: 1, borderColor: 'primary.200' }}>
                          <Typography variant="subtitle1" color="primary" sx={{ fontWeight: 600 }}>
                            {cta.platform}
                          </Typography>
                          <Typography variant="body1">
                            {cta.cta}
                          </Typography>
                        </Paper>
                      </motion.div>
                    </Grid>
                  ))}
                </Grid>
              </AccordionDetails>
            </Accordion>

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 4 }}>
              <Button
                variant="outlined"
                onClick={onBackToCreate}
                startIcon={<AutoFixHigh />}
              >
                Back to Create
              </Button>
              <Button
                variant="contained"
                onClick={onBackToCreate}
              >
                Apply Optimizations
              </Button>
            </Box>
          </CardContent>
        </Card>
      </motion.div>
    </Box>
  );
};

export default OptimizationPanel;