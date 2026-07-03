import { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box,
  CircularProgress,
  IconButton,
  Button,
} from '@mui/material';
import { Visibility as VisibilityIcon } from '@mui/icons-material';
import { apiCall } from '../../utils/adminApi';

interface Enquiry {
  _id: string;
  name: string;
  email: string;
  subject?: string;
  company?: string;
  message: string;
  createdAt: string;
}

export default function EnquiriesManagement() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [filteredEnquiries, setFilteredEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [openDialog, setOpenDialog] = useState(false);

  useEffect(() => {
    fetchEnquiries();
  }, []);

  useEffect(() => {
    filterEnquiries();
  }, [searchTerm, enquiries]);

  const fetchEnquiries = async () => {
    try {
      setLoading(true);
      const data = await apiCall('GET', '/enquiries');
      setEnquiries(data);
    } catch (error) {
      console.error('Error fetching enquiries:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterEnquiries = () => {
    if (!searchTerm.trim()) {
      setFilteredEnquiries(enquiries);
      return;
    }

    const term = searchTerm.toLowerCase();
    const filtered = enquiries.filter(
      (enquiry) =>
        enquiry.name.toLowerCase().includes(term) ||
        enquiry.email.toLowerCase().includes(term) ||
        (enquiry.subject && enquiry.subject.toLowerCase().includes(term))
    );
    setFilteredEnquiries(filtered);
  };

  const handleOpenDialog = (enquiry: Enquiry) => {
    setSelectedEnquiry(enquiry);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedEnquiry(null);
  };

  if (loading) return <CircularProgress />;

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <h2>Enquiries Management</h2>
        <TextField
          placeholder="Search by name, email, or subject..."
          variant="outlined"
          size="small"
          fullWidth
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{ maxWidth: 400, mt: 1 }}
        />
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
            <TableRow>
              <TableCell>
                <strong>Name</strong>
              </TableCell>
              <TableCell>
                <strong>Email</strong>
              </TableCell>
              <TableCell>
                <strong>Subject</strong>
              </TableCell>
              <TableCell>
                <strong>Date</strong>
              </TableCell>
              <TableCell align="right">
                <strong>Actions</strong>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredEnquiries.length > 0 ? (
              filteredEnquiries.map((enquiry) => (
                <TableRow key={enquiry._id} hover>
                  <TableCell>{enquiry.name}</TableCell>
                  <TableCell>{enquiry.email}</TableCell>
                  <TableCell>{enquiry.subject || '—'}</TableCell>
                  <TableCell>{new Date(enquiry.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      onClick={() => handleOpenDialog(enquiry)}
                      color="primary"
                      title="View details"
                    >
                      <VisibilityIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 3, color: '#999' }}>
                  No enquiries found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {selectedEnquiry && (
        <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
          <DialogTitle>Enquiry Details</DialogTitle>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <TextField label="Name" fullWidth value={selectedEnquiry.name} InputProps={{ readOnly: true }} />
            <TextField label="Email" fullWidth value={selectedEnquiry.email} InputProps={{ readOnly: true }} />
            <TextField label="Subject" fullWidth value={selectedEnquiry.subject || '—'} InputProps={{ readOnly: true }} />
            <TextField
              label="Company"
              fullWidth
              value={selectedEnquiry.company || '—'}
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Message"
              fullWidth
              multiline
              rows={6}
              value={selectedEnquiry.message}
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Submitted"
              fullWidth
              value={new Date(selectedEnquiry.createdAt).toLocaleString()}
              InputProps={{ readOnly: true }}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Close</Button>
          </DialogActions>
        </Dialog>
      )}
    </Box>
  );
}
