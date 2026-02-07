import { Box, Container, Typography, Card, CardContent, Chip, Grid, Paper, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import StarIcon from '@mui/icons-material/Star';

export default function Skills() {
  const skillCategories = [
    {
      category: 'Programming Languages',
      icon: CodeIcon,
      skills: ['Java', 'C', 'Python', 'SQL'],
    },
    {
      category: 'Web Technologies',
      icon: CodeIcon,
      skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React.js', 'MUI'],
    },
    {
      category: 'Tools & Platforms',
      icon: CodeIcon,
      skills: ['GitHub', 'Git', 'AWS', 'VS Code', 'JIRA', 'Postman', 'MongoDB'],
    },
  ];

  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', py: 6 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 5, color: '#667eea' }}>
          <CodeIcon sx={{ mr: 2, verticalAlign: 'middle' }} />
          Technical Skills
        </Typography>

        <Grid container spacing={3} sx={{ mb: 6 }}>
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <Grid key={idx} size={{ xs: 12, md: 6, lg: 4 }}>
                <Card
                  sx={{
                    borderRadius: 2,
                    height: '100%',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: '#fff',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 12px 24px rgba(102, 126, 234, 0.3)',
                    },
                  }}
                >
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Icon sx={{ mr: 1 }} />
                      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        {category.category}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {category.skills.map((skill, skillIdx) => (
                        <Chip
                          key={skillIdx}
                          label={skill}
                          sx={{
                            background: 'rgba(255, 255, 255, 0.2)',
                            color: '#fff',
                            fontWeight: '600',
                            '&:hover': {
                              background: 'rgba(255, 255, 255, 0.3)',
                            },
                          }}
                        />
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        {/* Achievements Section */}
        <Paper sx={{ p: 4, borderRadius: 2, background: '#fff' }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3, color: '#667eea' }}>
            <EmojiEventsIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
            Achievements
          </Typography>
          <List>
            <ListItem sx={{ pl: 0 }}>
              <ListItemIcon sx={{ color: '#ffc107' }}>
                <StarIcon />
              </ListItemIcon>
              <ListItemText primary="Solved 200+ problems on LeetCode" />
            </ListItem>
            <ListItem sx={{ pl: 0 }}>
              <ListItemIcon sx={{ color: '#ffc107' }}>
                <StarIcon />
              </ListItemIcon>
              <ListItemText primary="5-star Coder on HackerRank in Java" />
            </ListItem>
          </List>
        </Paper>
      </Container>
    </Box>
  );
}
