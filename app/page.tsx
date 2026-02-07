import { Box, Container, Typography, Button, Grid, Paper, Divider, Stack, Card, CardContent } from '@mui/material';
import Link from 'next/link';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import WorkIcon from '@mui/icons-material/Work';
import SchoolIcon from '@mui/icons-material/School';
import FolderIcon from '@mui/icons-material/Folder';
import CodeIcon from '@mui/icons-material/Code';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import StarIcon from '@mui/icons-material/Star';

export default function Home() {
  const navigationLinks = [
    { icon: WorkIcon, label: 'Experience', href: '/experience' },
    { icon: SchoolIcon, label: 'Education', href: '/education' },
    { icon: FolderIcon, label: 'Projects', href: '/projects' },
    { icon: CodeIcon, label: 'Skills', href: '/skills' },
  ];

  return (
    <Box sx={{ minHeight: '100vh', background: '#f8f9ff' }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: '#fff',
          py: { xs: 6, md: 10 },
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '-50%',
            right: '-10%',
            width: '500px',
            height: '500px',
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '50%',
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: '-50%',
            left: '-10%',
            width: '500px',
            height: '500px',
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '50%',
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Stack spacing={4} alignItems={{ xs: 'center', md: 'flex-start' }}>
            <Box sx={{ width: '100%' }}>
              <Typography
                variant="h2"
                component="h1"
                sx={{
                  fontWeight: '900',
                  mb: 2,
                  textAlign: { xs: 'center', md: 'left' },
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  textShadow: '0 2px 10px rgba(0,0,0,0.2)',
                }}
              >
                Tanaji Langote
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: '300',
                  mb: 3,
                  textAlign: { xs: 'center', md: 'left' },
                  fontSize: { xs: '1.2rem', md: '1.5rem' },
                  opacity: 0.95,
                  letterSpacing: '2px',
                }}
              >
                Frontend Developer | React.js | AWS Enthusiast
              </Typography>
              <Divider sx={{ my: 3, borderColor: 'rgba(255,255,255,0.3)', maxWidth: 100 }} />
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent={{ xs: 'center', md: 'flex-start' }}>
                <Button
                  variant="contained"
                  sx={{
                    background: '#fff',
                    color: '#667eea',
                    fontWeight: '700',
                    px: 3,
                    py: 1.2,
                    borderRadius: 2,
                    textTransform: 'capitalize',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      background: '#f0f0f0',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
                    },
                  }}
                  href="mailto:tanajiplangote@zohomail.in"
                >
                  <EmailIcon sx={{ mr: 1 }} /> Get In Touch
                </Button>
                <Button
                  variant="outlined"
                  sx={{
                    borderColor: '#fff',
                    color: '#fff',
                    fontWeight: '700',
                    px: 3,
                    py: 1.2,
                    borderRadius: 2,
                    border: '2px solid #fff',
                    textTransform: 'capitalize',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      background: 'rgba(255,255,255,0.15)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                  href="./projects"
                >
                  Explore My Work
                </Button>
              </Stack>
            </Box>
          </Stack>
        </Container>
      </Box>

      {/* Objective Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            background: '#fff',
            borderRadius: 3,
            border: '1px solid #e8e8f0',
            mb: 8,
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: '800', mb: 3, color: '#667eea' }}>
            Professional Objective
          </Typography>
          <Divider sx={{ mb: 3 }} />
          <Typography variant="body1" sx={{ lineHeight: 1.8, color: '#555', fontSize: '1.05rem' }}>
            Motivated and detail-oriented engineering student with expertise in AWS, Java, C, and SQL. 
            Demonstrated strong problem-solving abilities with <span style={{ fontWeight: 'bold' }}>200+ problems solved on LeetCode</span> and 
            <span style={{ fontWeight: 'bold' }}> 5-star rating in Java on HackerRank</span>. 
            Passionate about building responsive, user-friendly web applications with React.js and modern technologies. 
            Seeking to leverage technical expertise and collaborative mindset to contribute effectively in dynamic team environments.
          </Typography>
        </Paper>

        {/* Highlights Section */}
        <Box sx={{ mb: 8 }}>
          <Typography variant="h4" sx={{ fontWeight: '800', mb: 4, color: '#333', textAlign: 'center' }}>
            Key Highlights
          </Typography>
          <Grid container spacing={3}>
            {[
              { icon: EmojiEventsIcon, title: '200+', desc: 'LeetCode Problems' },
              { icon: StarIcon, title: '5-Star', desc: 'HackerRank Java' },
              { icon: CodeIcon, title: '3+', desc: 'Major Projects' },
              { icon: WorkIcon, title: 'Present', desc: 'Frontend Developer' },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Grid size={{ xs: 12, sm: 6, md: 3 }} key={idx}>
                  <Card
                    sx={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: '#fff',
                      borderRadius: 2,
                      textAlign: 'center',
                      p: 2,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: '0 12px 24px rgba(102, 126, 234, 0.3)',
                      },
                    }}
                  >
                    <CardContent>
                      <Icon sx={{ fontSize: 40, mb: 1 }} />
                      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                        {item.title}
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        {item.desc}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Box>

        {/* Navigation Section */}
        <Box id="skills" sx={{ mb: 2 }}>
          <Typography variant="h4" sx={{ fontWeight: '800', mb: 4, color: '#333', textAlign: 'center' }}>
            Explore My Portfolio
          </Typography>
          <Grid container spacing={3}>
            {navigationLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Grid key={link.label} size={{ xs: 12, sm: 6, md: 3 }}>
                  <Link href={link.href} style={{ textDecoration: 'none' }}>
                    <Paper
                      sx={{
                        p: 3,
                        borderRadius: 2,
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: '#fff',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        textAlign: 'center',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        '&:hover': {
                          transform: 'translateY(-12px)',
                          boxShadow: '0 20px 40px rgba(102, 126, 234, 0.4)',
                        },
                      }}
                    >
                      <Icon sx={{ fontSize: 50, mb: 2 }} />
                      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        {link.label}
                      </Typography>
                    </Paper>
                  </Link>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      </Container>

      {/* Contact Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: '#fff',
          py: { xs: 6, md: 8 },
          mt: 8,
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            component="h2"
            sx={{
              fontWeight: '800',
              mb: 2,
              textAlign: 'center',
              fontSize: { xs: '2rem', md: '2.5rem' },
            }}
          >
            Get In Touch
          </Typography>
          <Typography
            variant="body1"
            sx={{
              textAlign: 'center',
              mb: 4,
              opacity: 0.95,
              fontSize: '1.1rem',
              maxWidth: '600px',
              mx: 'auto',
            }}
          >
            Feel free to reach out for collaborations or just a friendly hello!
          </Typography>
          
          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Card
                sx={{
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#fff',
                  textAlign: 'center',
                  py: 3,
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    background: 'rgba(255,255,255,0.15)',
                    transform: 'translateY(-5px)',
                  },
                }}
              >
                <CardContent>
                  <EmailIcon sx={{ fontSize: '2.5rem', mb: 2 }} />
                  <Typography variant="h6" sx={{ fontWeight: '600', mb: 1 }}>
                    Email
                  </Typography>
                  <Typography
                    component="a"
                    href="mailto:tanajiplangote@zohomail.in"
                    sx={{
                      color: '#fff',
                      textDecoration: 'none',
                      '&:hover': {
                        textDecoration: 'underline',
                      },
                    }}
                  >
                    tanajiplangote@zohomail.in
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Card
                sx={{
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#fff',
                  textAlign: 'center',
                  py: 3,
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    background: 'rgba(255,255,255,0.15)',
                    transform: 'translateY(-5px)',
                  },
                }}
              >
                <CardContent>
                  <PhoneIcon sx={{ fontSize: '2.5rem', mb: 2 }} />
                  <Typography variant="h6" sx={{ fontWeight: '600', mb: 1 }}>
                    Phone
                  </Typography>
                  <Typography
                    component="a"
                    href="tel:+918805756722"
                    sx={{
                      color: '#fff',
                      textDecoration: 'none',
                      '&:hover': {
                        textDecoration: 'underline',
                      },
                    }}
                  >
                    +91 8805756722
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Card
                sx={{
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#fff',
                  textAlign: 'center',
                  py: 3,
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    background: 'rgba(255,255,255,0.15)',
                    transform: 'translateY(-5px)',
                  },
                }}
              >
                <CardContent>
                  <LinkedInIcon sx={{ fontSize: '2.5rem', mb: 2 }} />
                  <Typography variant="h6" sx={{ fontWeight: '600', mb: 1 }}>
                    LinkedIn
                  </Typography>
                  <Typography
                    component="a"
                    href="https://www.linkedin.com/in/tanaji-langote2003/"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      color: '#fff',
                      textDecoration: 'none',
                      '&:hover': {
                        textDecoration: 'underline',
                      },
                    }}
                  >
                    Connect with me
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
