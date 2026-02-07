'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  Drawer,
  Box,
  Container,
  useTheme,
  useMediaQuery,
  Typography,
  Stack,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import CodeIcon from '@mui/icons-material/Code'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Experience', href: '/experience' },
  { name: 'Education', href: '/education' },
  { name: 'Projects', href: '/projects' },
  { name: 'Skills', href: '/skills' },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  return (
    <>
      {/* Main Header */}
      <AppBar
        position="sticky"
        sx={{
          background: '#fff',
          boxShadow: '0 2px 12px rgba(102, 126, 234, 0.15)',
          color: '#333',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              py: 2,
            }}
          >
            {/* Logo/Name Section */}
            <Link href="/" style={{ textDecoration: 'none' }}>
              <Box
                sx={{
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  '&:hover': {
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                {/* Avatar Image */}
                <Image
                  src="/avatar.svg"
                  alt="Avatar"
                  width={45}
                  height={45}
                  style={{
                  borderRadius: '50%',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  padding: '4px',
                  }}
                />
                <Box>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: '800',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      letterSpacing: '-0.5px',
                    }}
                  >
                    TANAJI
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      display: 'block',
                      color: '#667eea',
                      fontWeight: '600',
                      fontSize: '0.7rem',
                      letterSpacing: '1px',
                    }}
                  >
                    LANGOTE
                  </Typography>
                </Box>
              </Box>
            </Link>

            {/* Desktop Navigation */}
            {!isMobile && (
              <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
                {navigation.map((item) => (
                  <Link key={item.name} href={item.href} style={{ textDecoration: 'none' }}>
                    <Button
                      sx={{
                        color: '#333',
                        fontWeight: '600',
                        fontSize: '0.95rem',
                        position: 'relative',
                        px: 2,
                        py: 1,
                        overflow: 'hidden',
                        '&::after': {
                          content: '""',
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          width: 0,
                          height: '3px',
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          transition: 'width 0.3s ease',
                        },
                        '&:hover::after': {
                          width: '100%',
                        },
                        '&:hover': {
                          color: '#667eea',
                        },
                      }}
                    >
                      {item.name}
                    </Button>
                  </Link>
                ))}
              </Box>
            )}

            {/* Social Icons - Desktop */}
            {!isMobile && (
              <Stack direction="row" spacing={1}>
                <IconButton
                  href="https://github.com/mr-tanaji"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    color: '#333',
                    '&:hover': {
                      color: '#667eea',
                      transform: 'translateY(-3px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  <GitHubIcon />
                </IconButton>                <IconButton
                  href="https://leetcode.com/u/tanaji2003/"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    color: '#333',
                    '&:hover': {
                      color: '#667eea',
                      transform: 'translateY(-3px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  <CodeIcon />
                </IconButton>                <IconButton
                  href="https://www.linkedin.com/in/tanaji-langote2003/"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    color: '#333',
                    '&:hover': {
                      color: '#667eea',
                      transform: 'translateY(-3px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  <LinkedInIcon />
                </IconButton>
                
                
              </Stack>
            )}

            {/* Mobile Menu Button */}
            {isMobile && (
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <IconButton
                  href="https://github.com/mr-tanaji"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ color: '#333' }}
                >
                  <GitHubIcon />
                </IconButton>
                <IconButton
                  href="https://www.linkedin.com/in/tanaji-langote2003/"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ color: '#333' }}
                >
                  <LinkedInIcon />
                </IconButton>
                <IconButton
                  href="https://leetcode.com/u/tanaji2003/"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ color: '#333' }}
                >
                  <CodeIcon />
                </IconButton>
                <IconButton
                  edge="end"
                  color="inherit"
                  onClick={() => setMobileMenuOpen(true)}
                  sx={{ color: '#333' }}
                >
                  <MenuIcon />
                </IconButton>
              </Box>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="top"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        sx={{
          '& .MuiDrawer-paper': {
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            marginTop: '0px',
            paddingTop: '16px',
          },
        }}
      >
        <Box
          sx={{
            width: '100%',
            p: 2,
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
            <IconButton
              onClick={() => setMobileMenuOpen(false)}
              sx={{ color: '#fff' }}
            >
              <CloseIcon />
            </IconButton>
          </Box>
          {navigation.map((item) => (
            <Link key={item.name} href={item.href} style={{ textDecoration: 'none' }}>
              <Button
                fullWidth
                onClick={() => setMobileMenuOpen(false)}
                sx={{
                  color: '#fff',
                  fontWeight: '600',
                  fontSize: '1rem',
                  justifyContent: 'flex-start',
                  py: 1.5,
                  '&:hover': {
                    background: 'rgba(255, 255, 255, 0.15)',
                  },
                }}
              >
                {item.name}
              </Button>
            </Link>
          ))}
        </Box>
      </Drawer>
    </>
  )
}
