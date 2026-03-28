// src/pages/QuoteForm.tsx
import { useState } from 'react';
import React from 'react';
import Grid from '@mui/material/Grid';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import TextField from '@mui/material/TextField';
import logo from '../assets/logo.png';
import ProductDetails from './Productdetails';
import Autocomplete from '@mui/material/Autocomplete';
import dayjs, { Dayjs } from 'dayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';

const sidebarWidth = 250;
const productCategories = ['Fashion & Lifestyle', 'Electronics & Gadgets'];
const vendors = ['Aroma', 'GreenLeaf Suplies'];

type BranchOption = {
    name: string;
    address?: string;
    isAdd?: boolean;
};

type Option = {
    name: string;
    isAdd?: boolean;
};

type ClientOption = {
    name: string;
    address?: string;
    companyName?: string;
    industry?: string;
    customerType?: string;
    contactName?: string;
    email?: string;
    mobile?: string;
    gst?: string;
    pan?: string;
    country?: string;
    state?: string;
    city?: string;
    postalCode?: string;
    isAdd?: boolean;
};

// ─── Shared Client Form Fields State ────────────────────────────────────────
type ClientFormData = {
    companyName: string;
    industry: Option | null;
    customerType: Option | null;
    contactName: string;
    email: string;
    mobile: string;
    gst: string;
    pan: string;
    country: Option | null;
    state: Option | null;
    city: Option | null;
    postalCode: string;
};

const emptyClientForm: ClientFormData = {
    companyName: '',
    industry: null,
    customerType: null,
    contactName: '',
    email: '',
    mobile: '',
    gst: '',
    pan: '',
    country: null,
    state: null,
    city: null,
    postalCode: '',
};

const initialClients: ClientOption[] = [
    {
        name: 'RR CO',
        companyName: 'RR CO',
        address: 'Nellore, Andhra Pradesh',
        email: 'rrco@example.com',
        mobile: '9876543210',
        gst: '37AABCU9603R1ZX',
        pan: 'AABCU9603R',
        country: 'India',
        state: 'Andhra Pradesh',
        city: 'Nellore',
        postalCode: '524001',
    },
];

export default function QuoteForm() {
    const [quotationDate, setQuotationDate] = React.useState<Dayjs | null>(dayjs());
    const [validTillDate, setValidTillDate] = React.useState<Dayjs | null>(dayjs());

    // ── Add Client dialog ──
    const [openAddClientDialog, setOpenAddClientDialog] = useState(false);
    const [addClientForm, setAddClientForm] = useState<ClientFormData>(emptyClientForm);

    // ── Edit Client dialog ──
    const [openEditClientDialog, setOpenEditClientDialog] = useState(false);
    const [editClientForm, setEditClientForm] = useState<ClientFormData>(emptyClientForm);

    // ── Client list & selected ──
    const [clientList, setClientList] = useState<ClientOption[]>(initialClients);
    const [client, setClient] = useState<ClientOption | null>(null);

    // ── Branch ──
    const [branchDetails, setBranchDetails] = useState<BranchOption>({ name: 'Main Branch', address: 'Hyderabad' });
    const [branches, setBranches] = useState<BranchOption[]>([
        { name: 'Main Branch', address: 'Hyderabad' },
        { name: 'Pune Branch', address: 'Pune' },
    ]);
    const [openAddBranchDialog, setOpenAddBranchDialog] = useState(false);
    const [newBranch, setNewBranch] = useState({ name: '', address: '' });

    // ── Shared styles ──
    const inputStyle = {
        mb: 0.5,
        '& .MuiOutlinedInput-root': {
            height: '45px',
            borderRadius: '6px',
            backgroundColor: '#fff',
            '& fieldset': { borderColor: '#c4c4c4' },
            '&.Mui-focused fieldset': { borderColor: '#1976d2', borderWidth: '2px' },
        },
        '& .MuiInputLabel-root': { color: '#666', '&.Mui-focused': { color: '#1976d2' } },
        '& .MuiInputLabel-shrink': { transform: 'translate(14px, -6px) scale(0.75)' },
    };

    // ─── Branch helpers ───────────────────────────────────────────────────────
    const handleAddBranch = () => {
        if (newBranch.name.trim() && newBranch.address.trim()) {
            const newBranchOption: BranchOption = { name: newBranch.name, address: newBranch.address };
            setBranches([...branches, newBranchOption]);
            setBranchDetails(newBranchOption);
            setNewBranch({ name: '', address: '' });
            setOpenAddBranchDialog(false);
        }
    };

    const handleBranchChange = (value: any) => {
        if (value) setBranchDetails(value);
    };

    // ─── Add Client helpers ───────────────────────────────────────────────────
    const handleOpenAddClient = () => {
        setAddClientForm(emptyClientForm);
        setOpenAddClientDialog(true);
    };

    const handleCreateClient = () => {
        const newClient: ClientOption = {
            name: addClientForm.companyName || 'New Client',
            companyName: addClientForm.companyName,
            address: [addClientForm.city?.name, addClientForm.state?.name, addClientForm.country?.name]
                .filter(Boolean)
                .join(', '),
            email: addClientForm.email,
            mobile: addClientForm.mobile,
            gst: addClientForm.gst,
            pan: addClientForm.pan,
            country: addClientForm.country?.name,
            state: addClientForm.state?.name,
            city: addClientForm.city?.name,
            postalCode: addClientForm.postalCode,
        };
        setClientList(prev => [...prev, newClient]);
        setClient(newClient);
        setOpenAddClientDialog(false);
    };

    // ─── Edit Client helpers ──────────────────────────────────────────────────
    const handleOpenEditClient = () => {
        if (!client) return;
        // Pre-fill edit form from selected client
        setEditClientForm({
            companyName: client.companyName || client.name || '',
            industry: null,
            customerType: null,
            contactName: '',
            email: client.email || '',
            mobile: client.mobile || '',
            gst: client.gst || '',
            pan: client.pan || '',
            country: client.country ? { name: client.country } : null,
            state: client.state ? { name: client.state } : null,
            city: client.city ? { name: client.city } : null,
            postalCode: client.postalCode || '',
        });
        setOpenEditClientDialog(true);
    };

    const handleSaveEditClient = () => {
        if (!client) return;
        const updatedClient: ClientOption = {
            ...client,
            name: editClientForm.companyName || client.name,
            companyName: editClientForm.companyName,
            address: [editClientForm.city?.name, editClientForm.state?.name, editClientForm.country?.name]
                .filter(Boolean)
                .join(', '),
            email: editClientForm.email,
            mobile: editClientForm.mobile,
            gst: editClientForm.gst,
            pan: editClientForm.pan,
            country: editClientForm.country?.name,
            state: editClientForm.state?.name,
            city: editClientForm.city?.name,
            postalCode: editClientForm.postalCode,
        };
        setClientList(prev => prev.map(c => c.name === client.name ? updatedClient : c));
        setClient(updatedClient);
        setOpenEditClientDialog(false);
    };

    // ─── Reusable Client Form Body ────────────────────────────────────────────
    const ClientFormBody = ({
        form,
        setForm,
    }: {
        form: ClientFormData;
        setForm: React.Dispatch<React.SetStateAction<ClientFormData>>;
    }) => (
        <DialogContent sx={{ p: '0 24px 0 24px' }}>
            {/* Row 1 */}
            <Grid container spacing={2} sx={{ mb: 1 }}>
                <Grid sx={{ flex: 1 }}>
                    <TextField
                        fullWidth
                        label="Company Name *"
                        value={form.companyName}
                        onChange={e => setForm(f => ({ ...f, companyName: e.target.value }))}
                        InputProps={{ style: { height: '50px', borderRadius: '6px' } }}
                        sx={inputStyle}
                    />
                </Grid>
                <Grid sx={{ flex: 1 }}>
                    <Autocomplete<Option>
                        options={['Aroma', 'Other'].map(i => ({ name: i }))}
                        getOptionLabel={o => o.name}
                        value={form.industry}
                        onChange={(_, v) => setForm(f => ({ ...f, industry: v }))}
                        renderInput={params => (
                            <TextField
                                {...params}
                                label="Industry *"
                                InputProps={{ ...params.InputProps, style: { height: 50, borderRadius: 6 } }}
                                sx={inputStyle}
                            />
                        )}
                    />
                </Grid>
            </Grid>

            {/* Row 2 */}
            <Grid container spacing={2} sx={{ mb: 1 }}>
                <Grid sx={{ flex: 1 }}>
                    <Autocomplete<Option>
                        options={['B2B', 'B2C'].map(i => ({ name: i }))}
                        getOptionLabel={o => o.name}
                        value={form.customerType}
                        onChange={(_, v) => setForm(f => ({ ...f, customerType: v }))}
                        renderInput={params => (
                            <TextField
                                {...params}
                                label="Customer Type"
                                InputProps={{ ...params.InputProps, style: { height: '50px', borderRadius: '6px' } }}
                                sx={inputStyle}
                            />
                        )}
                    />
                </Grid>
                <Grid sx={{ flex: 1 }}>
                    <TextField
                        fullWidth
                        label="Point of Contact Name *"
                        value={form.contactName}
                        onChange={e => setForm(f => ({ ...f, contactName: e.target.value }))}
                        InputProps={{ style: { height: '50px', borderRadius: '6px' } }}
                        sx={inputStyle}
                    />
                </Grid>
            </Grid>

            {/* Row 3 */}
            <Grid container spacing={2} sx={{ mb: 1 }}>
                <Grid sx={{ flex: 1 }}>
                    <TextField
                        fullWidth
                        label="Email *"
                        type="email"
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        InputProps={{ style: { height: '50px', borderRadius: '6px' } }}
                        sx={inputStyle}
                    />
                </Grid>
                <Grid sx={{ flex: 1 }}>
                    <TextField
                        fullWidth
                        label="Mobile Number *"
                        value={form.mobile}
                        onChange={e => setForm(f => ({ ...f, mobile: e.target.value }))}
                        InputProps={{ style: { height: '50px', borderRadius: '6px' } }}
                        sx={inputStyle}
                    />
                </Grid>
            </Grid>

            {/* Row 4 */}
            <Grid container spacing={2} sx={{ mb: 1 }}>
                <Grid sx={{ flex: 1 }}>
                    <TextField
                        fullWidth
                        label="GST *"
                        value={form.gst}
                        onChange={e => setForm(f => ({ ...f, gst: e.target.value }))}
                        InputProps={{ style: { height: '50px', borderRadius: '6px' } }}
                        sx={inputStyle}
                    />
                </Grid>
                <Grid sx={{ flex: 1 }}>
                    <TextField
                        fullWidth
                        label="PAN *"
                        value={form.pan}
                        onChange={e => setForm(f => ({ ...f, pan: e.target.value }))}
                        InputProps={{ style: { height: '50px', borderRadius: '6px' } }}
                        sx={inputStyle}
                    />
                </Grid>
            </Grid>

            {/* Row 5 */}
            <Grid container spacing={2} sx={{ mb: 1 }}>
                <Grid sx={{ flex: 1 }}>
                    <Autocomplete<Option>
                        options={['India', 'USA'].map(i => ({ name: i }))}
                        getOptionLabel={o => o.name}
                        value={form.country}
                        onChange={(_, v) => setForm(f => ({ ...f, country: v }))}
                        renderInput={params => (
                            <TextField
                                {...params}
                                label="Country *"
                                InputProps={{ ...params.InputProps, style: { height: '50px', borderRadius: '6px' } }}
                                sx={inputStyle}
                            />
                        )}
                    />
                </Grid>
                <Grid sx={{ flex: 1 }}>
                    <Autocomplete<Option>
                        options={['Maharashtra', 'Karnataka', 'Andhra Pradesh'].map(i => ({ name: i }))}
                        getOptionLabel={o => o.name}
                        value={form.state}
                        onChange={(_, v) => setForm(f => ({ ...f, state: v }))}
                        renderInput={params => (
                            <TextField
                                {...params}
                                label="State *"
                                InputProps={{ ...params.InputProps, style: { height: '50px', borderRadius: '6px' } }}
                                sx={inputStyle}
                            />
                        )}
                    />
                </Grid>
            </Grid>

            {/* Row 6 */}
            <Grid container spacing={2} sx={{ mb: 0 }}>
                <Grid sx={{ flex: 1 }}>
                    <Autocomplete<Option>
                        options={['Pune', 'Mumbai', 'Nellore'].map(i => ({ name: i }))}
                        getOptionLabel={o => o.name}
                        value={form.city}
                        onChange={(_, v) => setForm(f => ({ ...f, city: v }))}
                        renderInput={params => (
                            <TextField
                                {...params}
                                label="City *"
                                InputProps={{ ...params.InputProps, style: { height: '50px', borderRadius: '6px' } }}
                                sx={inputStyle}
                            />
                        )}
                    />
                </Grid>
                <Grid sx={{ flex: 1 }}>
                    <TextField
                        fullWidth
                        label="Postal Code"
                        value={form.postalCode}
                        onChange={e => setForm(f => ({ ...f, postalCode: e.target.value }))}
                        InputProps={{ style: { height: '50px', borderRadius: '6px' } }}
                        sx={inputStyle}
                    />
                </Grid>
            </Grid>
        </DialogContent>
    );

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Grid sx={{ minHeight: '100vh' }}>

                {/* Navbar */}
                <AppBar position="fixed">
                    <Toolbar>
                        <Typography variant="h6">Navbar</Typography>
                    </Toolbar>
                </AppBar>

                {/* Main */}
                <Grid sx={{ display: 'flex' }}>

                    {/* Sidebar */}
                    <Grid sx={{
                        width: sidebarWidth,
                        height: '100vh',
                        backgroundColor: '#fff',
                        boxShadow: '1px 0px 4px rgba(0,0,0,0.08)',
                        position: 'fixed',
                        left: 0,
                        top: 64,
                    }} />

                    {/* Center */}
                    <Grid sx={{ padding: '30px', width: '100%', marginTop: '-30px' }}>
                        <Typography sx={{ color: '#E53935', fontWeight: 600, fontSize: '20px', marginBottom: '10px' }}>
                            Create Quote
                        </Typography>

                        <Card sx={{ padding: '25px', boxShadow: '0 0 8px rgba(0,0,0,0.2)' }}>

                            {/* MAIN FLEX (FORM + LOGO) */}
                            <Grid sx={{ display: 'flex', alignItems: 'flex-start' }}>

                                {/* LEFT: FORM */}
                                <Grid sx={{ width: '75%' }}>
                                    {/* ROW 1 */}
                                    <Grid sx={{ display: 'flex', gap: '15px', mt: 1 }}>
                                        <Grid sx={{ width: '50%' }}>
                                            <TextField
                                                fullWidth
                                                label="Title *"
                                                InputProps={{ style: { height: 45 } }}
                                                sx={{
                                                    '& .MuiInputBase-root': { height: 45 },
                                                    backgroundColor: '#fafafa',
                                                    '& .MuiInputLabel-shrink': { transform: 'translate(14px, -7px) scale(0.75) !important' }
                                                }}
                                            />
                                        </Grid>
                                        <Grid sx={{ width: '50%' }}>
                                            <DatePicker
                                                label="Quotation Date *"
                                                value={quotationDate}
                                                onChange={val => setQuotationDate(val)}
                                                slotProps={{
                                                    textField: {
                                                        fullWidth: true,
                                                        InputProps: { style: { height: 45 } },
                                                        sx: {
                                                            '& .MuiInputBase-root': { height: 45 },
                                                            backgroundColor: '#fafafa',
                                                            '& .MuiInputLabel-shrink': { transform: 'translate(14px, -7px) scale(0.75) !important' }
                                                        }
                                                    }
                                                }}
                                            />
                                        </Grid>
                                    </Grid>

                                    {/* ROW 2 */}
                                    <Grid sx={{ display: 'flex', gap: '15px', mt: 2 }}>
                                        <Grid sx={{ width: '50%' }}>
                                            <DatePicker
                                                label="Valid Till Date *"
                                                value={validTillDate}
                                                onChange={val => setValidTillDate(val)}
                                                slotProps={{
                                                    textField: {
                                                        fullWidth: true,
                                                        InputProps: { style: { height: 45 } },
                                                        sx: { '& .MuiInputBase-root': { height: 45 }, backgroundColor: '#fafafa' }
                                                    }
                                                }}
                                            />
                                        </Grid>
                                        <Grid sx={{ width: '50%' }}>
                                            <Autocomplete
                                                options={productCategories}
                                                renderInput={params => (
                                                    <TextField
                                                        {...params}
                                                        label="Product Category *"
                                                        InputProps={{ ...params.InputProps, style: { height: 45 } }}
                                                        sx={{ '& .MuiInputBase-root': { height: 45 }, backgroundColor: '#fafafa' }}
                                                    />
                                                )}
                                            />
                                        </Grid>
                                    </Grid>

                                    {/* ROW 3 */}
                                    <Grid sx={{ display: 'flex', gap: '15px', mt: 2 }}>
                                        <Grid sx={{ width: '50%' }}>
                                            <Autocomplete
                                                options={vendors}
                                                renderInput={params => (
                                                    <TextField
                                                        {...params}
                                                        label="Vendors *"
                                                        InputProps={{ ...params.InputProps, style: { height: 45 } }}
                                                        sx={{ '& .MuiInputBase-root': { height: 45 }, backgroundColor: '#fafafa' }}
                                                    />
                                                )}
                                            />
                                        </Grid>
                                        <Grid sx={{ width: '50%' }} />
                                    </Grid>
                                </Grid>

                                {/* RIGHT: LOGO */}
                                <Grid sx={{ width: '25%', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '150px' }}>
                                    <img src={logo} alt="logo" style={{ height: 45 }} />
                                </Grid>
                            </Grid>

                            {/* QUOTATION ROW 1 */}
                            <Grid sx={{ display: 'flex', gap: '15px', mt: 2 }}>

                                {/* Quotation From */}
                                <Grid sx={{ width: '50%' }}>
                                    <Typography fontSize="14px" fontWeight="bold" mb={1}>Quotation From *</Typography>
                                    <Autocomplete
                                        options={[...branches, { name: '+ Add New Branch', isAdd: true }]}
                                        getOptionLabel={o => o.name}
                                        onChange={(e, value) => {
                                            if (value?.isAdd) setOpenAddBranchDialog(true);
                                            else handleBranchChange(value);
                                        }}
                                        renderOption={(props, option) => {
                                            if (option.isAdd) {
                                                return (
                                                    <li {...props} style={{ display: 'flex', justifyContent: 'center' }}>
                                                        <Button variant="contained" sx={{ backgroundColor: '#E53935', textTransform: 'none', borderRadius: '6px', fontSize: '0.875rem', padding: '6px 16px', '&:hover': { backgroundColor: '#d32f2f' } }}>
                                                            {option.name}
                                                        </Button>
                                                    </li>
                                                );
                                            }
                                            return <li {...props}>{option.name}</li>;
                                        }}
                                        renderInput={params => (
                                            <TextField
                                                {...params}
                                                placeholder="Select"
                                                sx={{ '& .MuiInputBase-root': { height: 45 }, backgroundColor: '#fafafa' }}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* Quotation For */}
                                <Grid sx={{ width: '50%' }}>
                                    <Typography fontSize="14px" fontWeight="bold" sx={{ mb: 1 }}>Quotation For *</Typography>
                                    <Autocomplete<ClientOption>
                                        options={[...clientList, { name: '+ Add New Client', isAdd: true }]}
                                        getOptionLabel={o => o.name}
                                        value={client}
                                        onChange={(e, value) => {
                                            if (value?.isAdd) handleOpenAddClient();
                                            else setClient(value);
                                        }}
                                        renderOption={(props, option) => {
                                            if (option?.isAdd) {
                                                return (
                                                    <li {...props} style={{ display: 'flex', justifyContent: 'center' }}>
                                                        <Button variant="contained" sx={{ backgroundColor: '#E53935', textTransform: 'none', borderRadius: '6px', fontSize: '0.875rem', padding: '6px 16px', '&:hover': { backgroundColor: '#D32F2F' } }}>
                                                            + Add New Client
                                                        </Button>
                                                    </li>
                                                );
                                            }
                                            return <li {...props}>{option.name}</li>;
                                        }}
                                        renderInput={params => (
                                            <TextField
                                                {...params}
                                                placeholder="Select Client"
                                                sx={{ '& .MuiInputBase-root': { height: 45 }, backgroundColor: '#fafafa' }}
                                            />
                                        )}
                                    />
                                </Grid>
                            </Grid>

                            {/* QUOTATION ROW 2 */}
                            <Grid sx={{ display: 'flex', gap: '15px', mt: 2 }}>

                                {/* Branch Details */}
                                <Grid sx={{ width: '50%', border: '1px solid #E0E0E0', borderRadius: '8px', p: 2, backgroundColor: '#F9F9F9', minHeight: '120px' }}>
                                    <Grid sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography fontWeight={600}>Branch details</Typography>
                                        <Typography sx={{ color: '#E53935', cursor: 'pointer', fontSize: '14px' }}>Edit ✎</Typography>
                                    </Grid>
                                    <Grid sx={{ mt: 1 }}>
                                        <Typography fontSize="14px" color="#666">
                                            Name: <span style={{ marginLeft: 40, color: '#000' }}>{branchDetails?.name}</span>
                                        </Typography>
                                        <Typography fontSize="14px" color="#666" mt={1}>
                                            Address: <span style={{ marginLeft: 20, color: '#000' }}>{branchDetails?.address}</span>
                                        </Typography>
                                    </Grid>
                                </Grid>

                                {/* Client Details */}
                                <Grid sx={{ width: '50%', border: '1px solid #E0E0E0', borderRadius: '8px', p: 2, backgroundColor: '#F9F9F9', minHeight: '120px' }}>
                                    {client ? (
                                        <>
                                            <Grid sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                                <Typography fontWeight={600}>Client details</Typography>
                                                {/* ── EDIT BUTTON → opens Edit Client Dialog ── */}
                                                <Typography
                                                    onClick={handleOpenEditClient}
                                                    sx={{ color: '#E53935', cursor: 'pointer', fontSize: '14px' }}
                                                >
                                                    Edit ✎
                                                </Typography>
                                            </Grid>
                                            <Grid sx={{ mt: 1 }}>
                                                <Typography fontSize="14px" color="#666">
                                                    Company Name: <span style={{ marginLeft: 8, color: '#000' }}>{client.companyName || client.name}</span>
                                                </Typography>
                                                <Typography fontSize="14px" color="#666" sx={{ mt: 1 }}>
                                                    Address: <span style={{ marginLeft: 8, color: '#000' }}>{client.address || 'No address'}</span>
                                                </Typography>
                                            </Grid>
                                        </>
                                    ) : (
                                        <>
                                            <Typography color="#777" sx={{ textAlign: 'center', mt: 2 }}>Select Client from the list</Typography>
                                            <Typography sx={{ my: 1, textAlign: 'center' }} color="#999">OR</Typography>
                                            <Button
                                                variant="contained"
                                                onClick={handleOpenAddClient}
                                                sx={{ backgroundColor: '#E53935', textTransform: 'none', borderRadius: '6px', mx: 'auto', display: 'block' }}
                                            >
                                                + Add New Client
                                            </Button>
                                        </>
                                    )}
                                </Grid>
                            </Grid>

                            {/* ── ADD BRANCH DIALOG ── */}
                            <Dialog
                                open={openAddBranchDialog}
                                onClose={() => setOpenAddBranchDialog(false)}
                                maxWidth="xs"
                                fullWidth
                                PaperProps={{ sx: { borderRadius: '12px', minHeight: '280px' } }}
                            >
                                <DialogTitle sx={{ fontWeight: 700, fontSize: '20px', color: '#E53935' }}>Add New Branch</DialogTitle>
                                <DialogContent sx={{ p: '16px 24px 20px 24px' }}>
                                    <TextField
                                        fullWidth autoFocus label="Name *"
                                        value={newBranch.name}
                                        onChange={e => setNewBranch({ ...newBranch, name: e.target.value })}
                                        InputProps={{ style: { height: '45px', borderRadius: '6px' } }}
                                        sx={{
                                            mb: 2, mt: 1.2,
                                            '& .MuiOutlinedInput-root': { borderRadius: '6px', backgroundColor: '#fff', '&.Mui-focused fieldset': { borderColor: '#1976d2' } },
                                            '& .MuiInputLabel-root': { color: '#666', '&.Mui-focused': { color: '#1976d2' } },
                                            '& .MuiInputLabel-shrink': { transform: 'translate(14px, -9px) scale(0.75)' }
                                        }}
                                    />
                                    <TextField
                                        fullWidth multiline minRows={3} label="Address *"
                                        value={newBranch.address}
                                        onChange={e => setNewBranch({ ...newBranch, address: e.target.value })}
                                        InputProps={{ style: { borderRadius: '6px' } }}
                                        sx={{
                                            '& .MuiOutlinedInput-root': { borderRadius: '6px', backgroundColor: '#fff', '& fieldset': { borderColor: '#c4c4c4' }, '&.Mui-focused fieldset': { borderColor: '#1976d2', borderWidth: '2px' } },
                                            '& .MuiInputLabel-root': { color: '#666', '&.Mui-focused': { color: '#1976d2' } },
                                            '& .MuiInputLabel-shrink': { transform: 'translate(14px, -9px) scale(0.75)' }
                                        }}
                                    />
                                </DialogContent>
                                <DialogActions sx={{ p: '12px 20px 20px', gap: '8px', justifyContent: 'flex-end' }}>
                                    <Button onClick={() => setOpenAddBranchDialog(false)} sx={{ textTransform: 'none', borderRadius: '6px', color: '#000', fontWeight: 600, minWidth: '64px', height: '36px', border: '1px solid #000', '&:hover': { backgroundColor: 'transparent' } }}>
                                        Cancel
                                    </Button>
                                    <Button
                                        variant="contained"
                                        onClick={handleAddBranch}
                                        disabled={!newBranch.name.trim() || !newBranch.address.trim()}
                                        sx={{ textTransform: 'none', borderRadius: '6px', backgroundColor: '#E53935 !important', color: 'white !important', fontWeight: 600, minWidth: '64px', height: '36px', '&:hover': { backgroundColor: '#D32F2F !important' }, '&.Mui-disabled': { backgroundColor: '#f5c6c3 !important', color: '#9e9e9e !important' } }}
                                    >
                                        Create
                                    </Button>
                                </DialogActions>
                            </Dialog>

                            <ProductDetails />

                            {/* ── ADD NEW CLIENT DIALOG ── */}
                            <Dialog
                                open={openAddClientDialog}
                                onClose={() => setOpenAddClientDialog(false)}
                                maxWidth="md"
                                fullWidth
                                PaperProps={{ sx: { borderRadius: '12px', minHeight: '500px' } }}
                            >
                                <DialogTitle sx={{ fontWeight: 700, fontSize: '20px', color: '#E53935', p: '20px 24px 16px' }}>
                                    Add New Client
                                </DialogTitle>

                                <ClientFormBody form={addClientForm} setForm={setAddClientForm} />

                                <DialogActions sx={{ p: '12px 20px 20px', gap: '8px', justifyContent: 'flex-end' }}>
                                    <Button
                                        onClick={() => setOpenAddClientDialog(false)}
                                        sx={{ textTransform: 'none', borderRadius: '6px', color: '#E53935', fontWeight: 600, minWidth: '64px', height: '36px', border: '1px solid #E53935', '&:hover': { backgroundColor: 'rgba(229,57,53,0.08)' } }}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        variant="contained"
                                        onClick={handleCreateClient}
                                        sx={{ textTransform: 'none', borderRadius: '6px', backgroundColor: '#E53935', color: 'white', fontWeight: 600, minWidth: '64px', height: '36px', '&:hover': { backgroundColor: '#D32F2F' } }}
                                    >
                                        Create
                                    </Button>
                                </DialogActions>
                            </Dialog>

                            {/* ── EDIT CLIENT DIALOG ── */}
                            <Dialog
                                open={openEditClientDialog}
                                onClose={() => setOpenEditClientDialog(false)}
                                maxWidth="md"
                                fullWidth
                                PaperProps={{ sx: { borderRadius: '12px', minHeight: '500px' } }}
                            >
                                <DialogTitle sx={{ fontWeight: 700, fontSize: '20px', color: '#E53935', p: '20px 24px 16px' }}>
                                    Edit Client
                                </DialogTitle>

                                {/* Same form body — but bound to editClientForm */}
                                <ClientFormBody form={editClientForm} setForm={setEditClientForm} />

                                <DialogActions sx={{ p: '12px 20px 20px', gap: '8px', justifyContent: 'flex-end' }}>
                                    <Button
                                        onClick={() => setOpenEditClientDialog(false)}
                                        sx={{ textTransform: 'none', borderRadius: '6px', color: '#E53935', fontWeight: 600, minWidth: '64px', height: '36px', border: '1px solid #E53935', '&:hover': { backgroundColor: 'rgba(229,57,53,0.08)' } }}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        variant="contained"
                                        onClick={handleSaveEditClient}
                                        sx={{ textTransform: 'none', borderRadius: '6px', backgroundColor: '#E53935', color: 'white', fontWeight: 600, minWidth: '64px', height: '36px', '&:hover': { backgroundColor: '#D32F2F' } }}
                                    >
                                        Save
                                    </Button>
                                </DialogActions>
                            </Dialog>

                        </Card>
                    </Grid>
                </Grid>
            </Grid>
        </LocalizationProvider>
    );
}