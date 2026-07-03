import { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box,
  CircularProgress,
  IconButton,
  Chip,
} from '@mui/material';
import { Delete as DeleteIcon, Edit as EditIcon, Add as AddIcon } from '@mui/icons-material';
import { apiCall, handleImageUpload } from '../../utils/adminApi';

export default function SuccessStoriesManagement() {
  const [stories, setStories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    clientName: '',
    clientCompany: '',
    category: 'General',
    image: '',
    featured: false,
    metric1: '',
    metric2: '',
    metric3: '',
  });

  useEffect(() => {
    fetchStories();
  }, []);

  const fetchStories = async () => {
    try {
      setLoading(true);
      const data = await apiCall('GET', '/success-stories');
      setStories(data);
    } catch (error) {
      console.error('Error fetching success stories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = (story?: any) => {
    if (story) {
      setEditingId(story._id);
      setFormData({
        title: story.title,
        description: story.description,
        content: story.content,
        clientName: story.clientName,
        clientCompany: story.clientCompany,
        category: story.category,
        image: story.image,
        featured: story.featured,
        metric1: story.resultMetrics?.metric1 || '',
        metric2: story.resultMetrics?.metric2 || '',
        metric3: story.resultMetrics?.metric3 || '',
      });
    } else {
      setEditingId(null);
      setFormData({
        title: '',
        description: '',
        content: '',
        clientName: '',
        clientCompany: '',
        category: 'General',
        image: '',
        featured: false,
        metric1: '',
        metric2: '',
        metric3: '',
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingId(null);
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const imageData = await handleImageUpload(file);
        setFormData({ ...formData, image: imageData });
      } catch (error) {
        console.error('Error uploading image:', error);
      }
    }
  };

  const handleSubmit = async () => {
    try {
      const submitData = {
        title: formData.title,
        description: formData.description,
        content: formData.content,
        clientName: formData.clientName,
        clientCompany: formData.clientCompany,
        category: formData.category,
        image: formData.image,
        featured: formData.featured,
        resultMetrics: {
          metric1: formData.metric1,
          metric2: formData.metric2,
          metric3: formData.metric3,
        },
      };

      if (editingId) {
        await apiCall('PUT', `/success-stories/${editingId}`, submitData);
      } else {
        await apiCall('POST', '/success-stories', submitData);
      }
      fetchStories();
      handleClose();
    } catch (error) {
      console.error('Error saving success story:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this success story?')) return;
    try {
      await apiCall('DELETE', `/success-stories/${id}`);
      fetchStories();
    } catch (error) {
      console.error('Error deleting success story:', error);
    }
  };

  if (loading) return <CircularProgress />;

  return (
    <Box>
      <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Success Stories Management</h2>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpen()}>
          Add Story
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
            <TableRow>
              <TableCell><strong>Title</strong></TableCell>
              <TableCell><strong>Client</strong></TableCell>
              <TableCell><strong>Company</strong></TableCell>
              <TableCell><strong>Category</strong></TableCell>
              <TableCell align="center"><strong>Featured</strong></TableCell>
              <TableCell align="right"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {stories.map((story) => (
              <TableRow key={story._id} hover>
                <TableCell>{story.title}</TableCell>
                <TableCell>{story.clientName}</TableCell>
                <TableCell>{story.clientCompany}</TableCell>
                <TableCell>{story.category}</TableCell>
                <TableCell align="center">
                  {story.featured && <Chip label="Featured" size="small" color="primary" />}
                </TableCell>
                <TableCell align="right">
                  <IconButton size="small" onClick={() => handleOpen(story)} color="primary">
                    <EditIcon />
                  </IconButton>
                  <IconButton size="small" onClick={() => handleDelete(story._id)} color="error">
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>{editingId ? 'Edit Success Story' : 'Add New Success Story'}</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          <TextField
            label="Title"
            fullWidth
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
          <TextField
            label="Description"
            fullWidth
            multiline
            rows={2}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
          <TextField
            label="Full Content"
            fullWidth
            multiline
            rows={3}
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          />
          <TextField
            label="Client Name"
            fullWidth
            value={formData.clientName}
            onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
          />
          <TextField
            label="Client Company"
            fullWidth
            value={formData.clientCompany}
            onChange={(e) => setFormData({ ...formData, clientCompany: e.target.value })}
          />
          <TextField
            label="Category"
            fullWidth
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          />
          <TextField
            label="Result Metric 1"
            fullWidth
            placeholder="e.g., 50% increase in revenue"
            value={formData.metric1}
            onChange={(e) => setFormData({ ...formData, metric1: e.target.value })}
          />
          <TextField
            label="Result Metric 2"
            fullWidth
            placeholder="e.g., 30% cost reduction"
            value={formData.metric2}
            onChange={(e) => setFormData({ ...formData, metric2: e.target.value })}
          />
          <TextField
            label="Result Metric 3"
            fullWidth
            placeholder="e.g., 95% customer satisfaction"
            value={formData.metric3}
            onChange={(e) => setFormData({ ...formData, metric3: e.target.value })}
          />
          <Box>
            <label>
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
              />
              {' '}Featured Story
            </label>
          </Box>
          <Button variant="outlined" component="label">
            Upload Image
            <input type="file" hidden accept="image/*" onChange={handleImageChange} />
          </Button>
          {formData.image && (
            <Box sx={{ mt: 1 }}>
              <img src={formData.image} alt="preview" style={{ maxWidth: '100%', maxHeight: '200px' }} />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
