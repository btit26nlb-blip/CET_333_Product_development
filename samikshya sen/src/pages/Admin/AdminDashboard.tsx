import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Tabs,
  Tab,
  Card,
  CardContent,
  Grid,
  CircularProgress,
  Typography,
  Button,
} from '@mui/material';
import { Logout as LogoutIcon } from '@mui/icons-material';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import styles from './Admin.module.css';
import ArticlesManagement from '../../components/AdminComponents/ArticlesManagement';
import EventsManagement from '../../components/AdminComponents/EventsManagement';
import GalleryManagement from '../../components/AdminComponents/GalleryManagement';
import SuccessStoriesManagement from '../../components/AdminComponents/SuccessStoriesManagement';
import AdminsManagement from '../../components/AdminComponents/AdminsManagement';
import EnquiriesManagement from '../../components/AdminComponents/EnquiriesManagement';
import { apiCall } from '../../utils/adminApi';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

function requireToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('adera_admin_token');
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState(0);
  const [stats, setStats] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const token = requireToken();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('adera_admin_token');
    navigate('/admin');
  };

  useEffect(() => {
    if (!token) {
      window.location.href = '/admin';
    } else {
      loadStats();
    }
  }, [token]);

  const loadStats = async () => {
    try {
      setLoading(true);
      const [articles, events, gallery, stories] = await Promise.all([
        apiCall('GET', '/articles'),
        apiCall('GET', '/events'),
        apiCall('GET', '/gallery'),
        apiCall('GET', '/success-stories'),
      ]);

      setStats({
        articles: articles.length,
        events: events.length,
        gallery: gallery.length,
        stories: stories.length,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const chartData = [
    { name: 'Articles', value: stats.articles || 0 },
    { name: 'Events', value: stats.events || 0 },
    { name: 'Gallery', value: stats.gallery || 0 },
    { name: 'Success Stories', value: stats.stories || 0 },
  ];

  return (
    <main className={styles.adminPage}>
      <Container maxWidth="lg">
        <header className={styles.dashboardHeader} style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <span>Professional Dashboard</span>
            <h1>Manage all website content, gallery, and events</h1>
          </div>
          <Button variant="outlined" startIcon={<LogoutIcon />} onClick={handleLogout} sx={{ mt: 1 }}>
            Logout
          </Button>
        </header>

        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
          <Tabs
            value={activeTab}
            onChange={(e, newValue) => setActiveTab(newValue)}
            sx={{
              '& .MuiTabs-indicator': {
                backgroundColor: '#3b82f6',
              },
              '& .MuiTab-root': {
                color: '#64748b',
                '&.Mui-selected': {
                  color: '#3b82f6',
                  fontWeight: 600,
                },
              },
            }}
          >
            <Tab label="Overview" id="tab-0" />
            <Tab label="Enquiries" id="tab-1" />
            <Tab label="Admins" id="tab-2" />
            <Tab label="Articles" id="tab-3" />
            <Tab label="Events" id="tab-4" />
            <Tab label="Gallery" id="tab-5" />
            <Tab label="Success Stories" id="tab-6" />
          </Tabs>
        </Box>

        <TabPanel value={activeTab} index={0}>
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            <>
              <Grid container spacing={2} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent sx={{ textAlign: 'center' }}>
                      <Typography color="textSecondary" gutterBottom>
                        Articles
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#3b82f6' }}>
                        {stats.articles || 0}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent sx={{ textAlign: 'center' }}>
                      <Typography color="textSecondary" gutterBottom>
                        Events
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#10b981' }}>
                        {stats.events || 0}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent sx={{ textAlign: 'center' }}>
                      <Typography color="textSecondary" gutterBottom>
                        Gallery Items
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#f59e0b' }}>
                        {stats.gallery || 0}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent sx={{ textAlign: 'center' }}>
                      <Typography color="textSecondary" gutterBottom>
                        Success Stories
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#8b5cf6' }}>
                        {stats.stories || 0}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>

              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 3 }}>
                    Content Overview
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={chartData} margin={{ top: 12, right: 16, bottom: 12, left: 0 }}>
                      <XAxis dataKey="name" tick={{ fill: '#64748b' }} />
                      <YAxis tick={{ fill: '#64748b' }} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </>
          )}
        </TabPanel>

        <TabPanel value={activeTab} index={1}>
          <EnquiriesManagement />
        </TabPanel>

        <TabPanel value={activeTab} index={2}>
          <AdminsManagement />
        </TabPanel>

        <TabPanel value={activeTab} index={3}>
          <ArticlesManagement />
        </TabPanel>

        <TabPanel value={activeTab} index={4}>
          <EventsManagement />
        </TabPanel>

        <TabPanel value={activeTab} index={5}>
          <GalleryManagement />
        </TabPanel>

        <TabPanel value={activeTab} index={6}>
          <SuccessStoriesManagement />
        </TabPanel>
      </Container>
    </main>
  );
}
