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

export default function GalleryManagement() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'General',
    tags: '',
    image: '',
    featured: false,
  });

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      setLoading(true);
      const data = await apiCall('GET', '/gallery');
      setItems(data);
    } catch (error) {
      console.error('Error fetching gallery:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = (item?: any) => {
    if (item) {
      setEditingId(item._id);
      setFormData({
        title: item.title,
        description: item.description || '',
        category: item.category,
        tags: item.tags.join(', '),
        image: item.image,
        featured: item.featured,
      });
    } else {
      setEditingId(null);
      setFormData({
        title: '',
        description: '',
        category: 'General',
        tags: '',
        image: '',
        featured: false,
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
        ...formData,
        tags: formData.tags.split(',').map(t => t.trim()),
      };

      if (editingId) {
        await apiCall('PUT', `/gallery/${editingId}`, submitData);
      } else {
        await apiCall('POST', '/gallery', submitData);
      }
      fetchGallery();
      handleClose();
    } catch (error) {
      console.error('Error saving gallery item:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this image?')) return;
    try {
      await apiCall('DELETE', `/gallery/${id}`);
      fetchGallery();
    } catch (error) {
      console.error('Error deleting gallery item:', error);
    }
  };

  if (loading) return <CircularProgress />;

  return (
    <Box>
      <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Gallery Management</h2>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpen()}>
          Add Image
        </Button>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 2 }}>
        {items.map((item) => (
          <Paper key={item._id} sx={{ overflow: 'hidden', position: 'relative', '&:hover': { boxShadow: 3 } }}>
            <img src={item.image} alt={item.title} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
            <Box sx={{ p: 1 }}>
              <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '4px' }}>{item.title}</div>
              {item.featured && <Chip label="Featured" size="small" color="primary" variant="outlined" />}
              <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                <IconButton size="small" onClick={() => handleOpen(item)} color="primary">
                  <EditIcon fontSize="small" />
                </IconButton>
                <IconButton size="small" onClick={() => handleDelete(item._id)} color="error">
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Box>
            </Box>
          </Paper>
        ))}
      </Box>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>{editingId ? 'Edit Gallery Item' : 'Add Gallery Image'}</DialogTitle>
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
            label="Category"
            fullWidth
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          />
          <TextField
            label="Tags (comma separated)"
            fullWidth
            value={formData.tags}
            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
          />
          <Box>
            <label>
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
              />
              {' '}Featured Image
            </label>
          </Box>
          <Button variant="outlined" component="label">
            Upload Image
            <input type="file" hidden accept="image/*" onChange={handleImageChange} />
          </Button>
          {formData.image && (
            <Box sx={{ mt: 1 }}>
              <img src={formData.image} alt="preview" style={{ maxWidth: '100%', maxHeight: '250px' }} />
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
