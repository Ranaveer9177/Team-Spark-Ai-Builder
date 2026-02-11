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
  Alert
} from '@mui/material';
import {
  SmartToy,
  ExpandMore,
  AutoFixHigh,
  TrendingUp,
  Psychology,
  Speed,
  Timeline
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const EnhancementPanel = ({
  enhancement,
  onApplyTitle,
  onApplyContent,
  selectedTitleSuggestion,
  selectedContentSuggestion,
  onBackToCreate
}) => {
  if (!enhancement) {
    return (
      <Box sx={{ p: 3 }}>
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 8 }}>
            <SmartToy sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              AI Content Enhancement
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Enter your title and content in the Create tab, then click "AI Enhance" to get improved suggestions.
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
              <SmartToy sx={{ mr: 2, color: 'primary.main', fontSize: 32 }} />
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                  ✨ AI Content Enhancement
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  AI-powered suggestions to improve your content's engagement and reach
                </Typography>
              </Box>
            </Box>

            {/* Title Suggestions */}
            <Accordion defaultExpanded sx={{ mb: 2 }}>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center' }}>
                  🎯 Improved Title Suggestions
                  <Chip label={`${enhancement.title_suggestions.length} options`} size="small" sx={{ ml: 2 }} />
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Alert severity="info" sx={{ mb: 3 }}>
                  <Typography variant="body2">
                    <strong>Original:</strong> "{enhancement.original.title}"
                  </Typography>
                </Alert>
                
                <Grid container spacing={2}>
                  {enhancement.title_suggestions.map((suggestion, index) => (
                    <Grid item xs={12} key={index}>
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        <Paper 
                          sx={{ 
                            p: 3, 
                            border: selectedTitleSuggestion?.title === suggestion.title ? 2 : 1,
                            borderColor: selectedTitleSuggestion?.title === suggestion.title ? 'success.main' : 'divider',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            '&:hover': { 
                              bgcolor: 'action.hover',
                              transform: 'translateY(-2px)',
                              boxShadow: 3
                            }
                          }}
                          onClick={() => onApplyTitle(suggestion)}
                        >
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                            <Typography variant="h6" sx={{ fontWeight: 600, flex: 1, mr: 2 }}>
                              {suggestion.title}
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 1 }}>
                              <Chip 
                                label={`${suggestion.score}/100`} 
                                color={suggestion.score >= 80 ? 'success' : suggestion.score >= 60 ? 'warning' : 'default'}
                                size="small"
                                icon={<Speed />}
                              />
                              <Chip 
                                label={suggestion.estimated_reach_boost} 
                                color="primary" 
                                size="small"
                                icon={<TrendingUp />}
                              />
                            </Box>
                          </Box>
                          
                          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
                            {suggestion.improvements.map((improvement, idx) => (
                              <Chip 
                                key={idx} 
                                label={improvement} 
                                size="small" 
                                variant="outlined"
                                color="success"
                              />
                            ))}
                          </Box>
                          
                          <Button 
                            size="small" 
                            variant={selectedTitleSuggestion?.title === suggestion.title ? "contained" : "outlined"}
                            color="success"
                            onClick={(e) => {
                              e.stopPropagation();
                              onApplyTitle(suggestion);
                            }}
                          >
                            {selectedTitleSuggestion?.title === suggestion.title ? "✓ Applied" : "Apply This Title"}
                          </Button>
                        </Paper>
                      </motion.div>
                    </Grid>
                  ))}
                </Grid>
              </AccordionDetails>
            </Accordion>

            {/* Content Enhancement */}
            <Accordion sx={{ mb: 2 }}>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center' }}>
                  📝 Content Enhancement
                  <Chip 
                    label={`+${enhancement.content_enhancement.engagement_potential}`} 
                    color="success" 
                    size="small" 
                    sx={{ ml: 2 }} 
                  />
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 600 }}>
                      Original Content:
                    </Typography>
                    <Paper sx={{ p: 3, bgcolor: 'grey.50', minHeight: 120 }}>
                      <Typography variant="body2">
                        {enhancement.content_enhancement.original_content}
                      </Typography>
                    </Paper>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 600 }}>
                      AI-Enhanced Content:
                    </Typography>
                    <Paper 
                      sx={{ 
                        p: 3, 
                        bgcolor: selectedContentSuggestion ? 'success.50' : 'primary.50',
                        border: selectedContentSuggestion ? 2 : 1,
                        borderColor: selectedContentSuggestion ? 'success.main' : 'primary.main',
                        minHeight: 120,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          boxShadow: 3
                        }
                      }}
                      onClick={onApplyContent}
                    >
                      <Typography variant="body2">
                        {enhancement.content_enhancement.improved_content}
                      </Typography>
                    </Paper>
                    
                    <Button 
                      variant={selectedContentSuggestion ? "contained" : "outlined"}
                      color="success"
                      sx={{ mt: 2 }}
                      onClick={onApplyContent}
                      fullWidth
                    >
                      {selectedContentSuggestion ? "✓ Applied" : "Apply Enhanced Content"}
                    </Button>
                  </Grid>
                </Grid>
                
                {/* Enhancement Metrics */}
                <Box sx={{ mt: 4 }}>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                    📊 Enhancement Metrics
                  </Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={6} md={3}>
                      <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'primary.50' }}>
                        <Psychology sx={{ fontSize: 32, color: 'primary.main', mb: 1 }} />
                        <Typography variant="h5" color="primary" sx={{ fontWeight: 700 }}>
                          {enhancement.content_enhancement.readability_score}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Readability Score
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={6} md={3}>
                      <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'success.50' }}>
                        <TrendingUp sx={{ fontSize: 32, color: 'success.main', mb: 1 }} />
                        <Typography variant="h5" color="success.main" sx={{ fontWeight: 700 }}>
                          {enhancement.content_enhancement.engagement_potential}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Engagement Boost
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={6} md={3}>
                      <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'info.50' }}>
                        <Timeline sx={{ fontSize: 32, color: 'info.main', mb: 1 }} />
                        <Typography variant="h5" color="info.main" sx={{ fontWeight: 700 }}>
                          {enhancement.content_enhancement.improvements.length_change > 0 ? '+' : ''}{enhancement.content_enhancement.improvements.length_change}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Character Change
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={6} md={3}>
                      <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'warning.50' }}>
                        <AutoFixHigh sx={{ fontSize: 32, color: 'warning.main', mb: 1 }} />
                        <Typography variant="h5" color="warning.main" sx={{ fontWeight: 700 }}>
                          {enhancement.content_enhancement.improvements.engagement_elements_added}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Engagement Elements
                        </Typography>
                      </Paper>
                    </Grid>
                  </Grid>
                </Box>
                
                {/* Key Changes */}
                <Box sx={{ mt: 4 }}>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                    🔧 Key Improvements Made
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {enhancement.content_enhancement.key_changes.map((change, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.2, delay: index * 0.1 }}
                      >
                        <Chip 
                          label={change} 
                          color="primary" 
                          variant="outlined"
                          size="small"
                        />
                      </motion.div>
                    ))}
                  </Box>
                </Box>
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
                disabled={!selectedTitleSuggestion && !selectedContentSuggestion}
              >
                Continue with Enhancements
              </Button>
            </Box>
          </CardContent>
        </Card>
      </motion.div>
    </Box>
  );
};

export default EnhancementPanel;