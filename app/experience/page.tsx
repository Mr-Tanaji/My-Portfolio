import { Box, Container, Typography, Paper, List, ListItem, ListItemIcon, ListItemText, Divider, Card, CardContent } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WorkHistoryIcon from '@mui/icons-material/WorkHistory';
import SchoolIcon from '@mui/icons-material/School';
import GroupsIcon from '@mui/icons-material/Groups';

export default function Experience() {
  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', py: 6 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 5, color: '#667eea' }}>
          Experience
        </Typography>

        {/* Internship */}
        <Paper sx={{ p: 4, mb: 4, borderRadius: 2, borderLeft: '5px solid #667eea' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333' }}>
                <WorkHistoryIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                Frontend Developer Intern
              </Typography>
              <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                Tecnotree Convergence Pvt. Ltd. • Bengaluru, India
              </Typography>
            </Box>
            <Typography variant="caption" sx={{ color: '#667eea', fontWeight: 'bold' }}>
              Jul 2025 – Present
            </Typography>
          </Box>
          <Divider sx={{ my: 2 }} />
          <List sx={{ pl: 0 }}>
            <ListItem sx={{ pl: 0 }}>
              <ListItemIcon sx={{ minWidth: 32, color: '#667eea' }}>
                <CheckCircleIcon />
              </ListItemIcon>
              <ListItemText primary="Developed and enhanced responsive user interfaces using React.js, adding new features to existing modules for improved customer experience." />
            </ListItem>
            <ListItem sx={{ pl: 0 }}>
              <ListItemIcon sx={{ minWidth: 32, color: '#667eea' }}>
                <CheckCircleIcon />
              </ListItemIcon>
              <ListItemText primary="Performed debugging of software applications to identify and fix code errors, improving functionality and performance." />
            </ListItem>
            <ListItem sx={{ pl: 0 }}>
              <ListItemIcon sx={{ minWidth: 32, color: '#667eea' }}>
                <CheckCircleIcon />
              </ListItemIcon>
              <ListItemText primary="Collaborated with the development team to test and implement solutions effectively." />
            </ListItem>
          </List>
        </Paper>

        {/* Certifications */}
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3, color: '#667eea', mt: 4 }}>
          <SchoolIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
          Certifications &amp; Training
        </Typography>
        <List>
          {[
            'Agile Fundamentals: Including Scrum &amp; Kanban - Udemy',
            'Learn Programming with Java An Interactive Way - Infosys Springboard',
            'Introduction to Cloud - Cognitive Class.ai',
            'SQL - HackerRank',
          ].map((cert, idx) => (
            <ListItem key={idx} sx={{ pl: 0 }}>
              <ListItemIcon sx={{ minWidth: 32, color: '#667eea' }}>
                <CheckCircleIcon />
              </ListItemIcon>
              <ListItemText primary={cert} />
            </ListItem>
          ))}
        </List>

        {/* Co-curricular Activities */}
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3, color: '#667eea', mt: 4 }}>
          <GroupsIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
          Co-curricular Activities
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
          <Card sx={{ borderRadius: 2 }}>
            <CardContent>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#667eea', mb: 1 }}>
                Police Mitra, Ashadhi Ekadashi (Wari) Celebrations
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Assisted local police in crowd management and public safety, developing teamwork, communication, and crisis management skills.
              </Typography>
            </CardContent>
          </Card>
          <Card sx={{ borderRadius: 2 }}>
            <CardContent>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#667eea', mb: 1 }}>
                Co-Treasurer, ELITE 2K23 Student Forum
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Managed financial operations, assisted in budget planning, developing strong organizational and analytical skills.
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Container>
    </Box>
  );
}
