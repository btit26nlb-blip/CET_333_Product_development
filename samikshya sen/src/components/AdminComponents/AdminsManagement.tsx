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
  Alert,
} from '@mui/material';
import { Delete as DeleteIcon, Add as AddIcon, LockReset as LockResetIcon } from '@mui/icons-material';
import { apiCall } from '../../utils/adminApi';

export default function AdminsManagement() {
  const [admins, setAdmins] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);
  const [selectedAdminId, setSelectedAdminId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [passwordMessage, setPasswordMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [passwordData, setPasswordData] = useState({
    newPassword: '',
    confirmPassword: '',
  });

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    try {
      setLoading(true);
      const data = await apiCall('GET', '/admin');
      setAdmins(data);
    } catch (error) {
      console.error('Error fetching admins:', error);
      setMessage({ type: 'error', text: 'Failed to fetch admins' });
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = () => {
    setFormData({ email: '', password: '' });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setMessage(null);
  };

  const handleSubmit = async () => {
    if (!formData.email || !formData.password) {
      setMessage({ type: 'error', text: 'Please fill all fields' });
      return;
    }

    try {
      await apiCall('POST', '/admin/register', formData);
      setMessage({ type: 'success', text: 'Admin added successfully' });
      fetchAdmins();
      setTimeout(handleClose, 1500);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to add admin' });
      console.error('Error adding admin:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this admin?')) return;
    try {
      await apiCall('DELETE', `/admin/${id}`);
      setMessage({ type: 'success', text: 'Admin deleted successfully' });
      fetchAdmins();
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to delete admin' });
      console.error('Error deleting admin:', error);
    }
  };

  const handleOpenPasswordDialog = (adminId: string) => {
    setSelectedAdminId(adminId);
    setPasswordData({ newPassword: '', confirmPassword: '' });
    setPasswordMessage(null);
    setPasswordDialogOpen(true);
  };

  const handleClosePasswordDialog = () => {
    setPasswordDialogOpen(false);
    setSelectedAdminId(null);
    setPasswordMessage(null);
  };

  const handleChangePassword = async () => {
    if (!passwordData.newPassword || !passwordData.confirmPassword) {
      setPasswordMessage({ type: 'error', text: 'Please fill all fields' });
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordMessage({ type: 'error', text: 'Passwords do not match' });
      return;
    }

    if (passwordData.newPassword.length < 8) {
      setPasswordMessage({ type: 'error', text: 'Password must be at least 8 characters' });
      return;
    }

    try {
      await apiCall('PATCH', `/admin/${selectedAdminId}/password`, {
        password: passwordData.newPassword,
      });
      setPasswordMessage({ type: 'success', text: 'Password changed successfully' });
      setTimeout(handleClosePasswordDialog, 1500);
    } catch (error) {
      setPasswordMessage({ type: 'error', text: 'Failed to change password' });
      console.error('Error changing password:', error);
    }
  };

  if (loading) return <CircularProgress />;

  return (
    <Box>
      <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Admin Users Management</h2>
        <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpen}>
          Add Admin
        </Button>
      </Box>

      {message && (
        <Alert severity={message.type} sx={{ mb: 2 }} onClose={() => setMessage(null)}>
          {message.text}
        </Alert>
      )}

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
            <TableRow>
              <TableCell><strong>Email</strong></TableCell>
              <TableCell><strong>Created</strong></TableCell>
              <TableCell align="right"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {admins.map((admin) => (
              <TableRow key={admin._id} hover>
                <TableCell>{admin.email}</TableCell>
                <TableCell>{new Date(admin.createdAt).toLocaleDateString()}</TableCell>
                <TableCell align="right">
                  <IconButton
                    size="small"
                    onClick={() => handleOpenPasswordDialog(admin._id)}
                    color="primary"
                    title="Change password"
                  >
                    <LockResetIcon />
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={() => handleDelete(admin._id)}
                    color="error"
                    disabled={admins.length === 1}
                    title={admins.length === 1 ? 'Cannot delete the last admin' : 'Delete admin'}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Admin</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          {message && <Alert severity={message.type}>{message.text}</Alert>}
          <TextField
            label="Email"
            type="email"
            fullWidth
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="admin@example.com"
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            placeholder="Enter password"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            Add Admin
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={passwordDialogOpen} onClose={handleClosePasswordDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Change Password</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          {passwordMessage && <Alert severity={passwordMessage.type}>{passwordMessage.text}</Alert>}
          <TextField
            label="New Password"
            type="password"
            fullWidth
            value={passwordData.newPassword}
            onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
            placeholder="Enter new password (min. 8 characters)"
          />
          <TextField
            label="Confirm Password"
            type="password"
            fullWidth
            value={passwordData.confirmPassword}
            onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
            placeholder="Confirm new password"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClosePasswordDialog}>Cancel</Button>
          <Button onClick={handleChangePassword} variant="contained">
            Change Password
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
