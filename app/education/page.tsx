import { Box, Container, Typography, Paper, Grid, Card, CardContent } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';

export default function Education() {
  const educationData = [
    {
      degree: 'Bachelor of Technology',
      field: 'Electronics and Telecommunication',
      institution: "SVERI's College of Engineering",
      location: 'Pandharpur, Maharashtra',
      duration: 'Dec 2021 – Jul 2025',
      details: [{ label: 'GPA', value: '8.82' }, { label: 'Honours', value: 'Data Science' }],
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Maharashtra Udaygiri Mahavidyalay',
      location: 'Udgir, Maharashtra',
      duration: 'Jun 2020 – May 2021',
      details: [{ label: 'Marks', value: '78.33%' }],
    },
    {
      degree: 'Secondary School Certificate (SSC)',
      institution: 'Vidhya Vardhini Highschool',
      location: 'Udgir, Maharashtra',
      duration: 'Jun 2018 – May 2019',
      details: [{ label: 'Marks', value: '78.80%' }],
    },
  ];

  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', py: 6 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 5, color: '#667eea' }}>
          <SchoolIcon sx={{ mr: 2, verticalAlign: 'middle' }} />
          Education
        </Typography>

        <Grid container spacing={3}>
          {educationData.map((edu, idx) => (
            <Grid key={idx} size={{ xs: 12 }}>
              <Paper
                sx={{
                  p: 4,
                  borderRadius: 2,
                  borderLeft: '5px solid #667eea',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    boxShadow: '0 8px 24px rgba(102, 126, 234, 0.15)',
                  },
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333' }}>
                      {edu.degree}
                    </Typography>
                    {edu.field && (
                      <Typography variant="body2" sx={{ color: '#667eea', mt: 0.5 }}>
                        {edu.field}
                      </Typography>
                    )}
                    <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                      {edu.institution} • {edu.location}
                    </Typography>
                  </Box>
                  <Typography variant="caption" sx={{ color: '#667eea', fontWeight: 'bold' }}>
                    {edu.duration}
                  </Typography>
                </Box>
                <Grid container spacing={2} sx={{ mt: 2 }}>
                  {edu.details.map((detail, detailIdx) => (
                    <Grid key={detailIdx} size={{ xs: 12, sm: 6 }}>
                      <Card sx={{ background: '#f5f7fa', border: '1px solid #e0e0e0' }}>
                        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                          <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 'bold' }}>
                            {detail.label}
                          </Typography>
                          <Typography variant="h6" sx={{ color: '#667eea', fontWeight: 'bold' }}>
                            {detail.value}
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
