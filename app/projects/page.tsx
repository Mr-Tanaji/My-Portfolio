import { Box, Container, Typography, Card, CardContent, Chip, Grid, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import FolderIcon from '@mui/icons-material/Folder';
import ArrowRightIcon from '@mui/icons-material/ArrowRight';

export default function Projects() {
  const projects = [
    {
      title: 'Hostel Management System',
      technologies: ['Java', 'SQL', 'JDBC'],
      description: [
        'Developed a secure Hostel Management System using Java and SQL',
        'Utilized SQL for efficient data storage and retrieval of student information, room details, and billing records.',
      ],
    },
    {
      title: 'Portfolio Website',
      technologies: ['Next.js', 'React.js', 'Material-UI', 'HTML', 'CSS', 'TypeScript', 'AWS'],
      description: [
        'Designed and developed a responsive personal portfolio website using Next.js, React.js, Material-UI, HTML, and CSS.',
        'Implemented server-side rendering for improved performance and SEO optimization with TypeScript for type safety.',
        'Deployed the website on AWS Cloud, leveraging services like Amazon EC2 for scalability.',
      ],
    },
    {
      title: 'ChatBot',
      technologies: ['AWS', 'AWS Lex'],
      description: [
        'Developed chatbot using AWS Lex to enable natural language interactions.',
        'Implemented intent recognition, slot filling, and multi-turn conversations to enhance user experience.',
        'Deployed the chatbot for real-time user interactions, improving automation and efficiency.',
      ],
    },
  ];

  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', py: 6 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 5, color: '#667eea' }}>
          <FolderIcon sx={{ mr: 2, verticalAlign: 'middle' }} />
          Projects
        </Typography>

        <Grid container spacing={3}>
          {projects.map((project, idx) => (
            <Grid key={idx} size={{ xs: 12 }}>
              <Card
                sx={{
                  borderRadius: 2,
                  borderLeft: '5px solid #667eea',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateX(8px)',
                    boxShadow: '0 12px 24px rgba(102, 126, 234, 0.2)',
                  },
                }}
              >
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333', mb: 2 }}>
                    {project.title}
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                    {project.technologies.map((tech, techIdx) => (
                      <Chip
                        key={techIdx}
                        label={tech}
                        size="small"
                        sx={{
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: '#fff',
                          fontWeight: '600',
                        }}
                      />
                    ))}
                  </Box>
                  <List sx={{ pl: 0 }}>
                    {project.description.map((desc, descIdx) => (
                      <ListItem key={descIdx} sx={{ pl: 0, pb: 1 }}>
                        <ListItemIcon sx={{ minWidth: 32, color: '#667eea' }}>
                          <ArrowRightIcon />
                        </ListItemIcon>
                        <ListItemText primary={desc} />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
