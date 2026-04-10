"use client";
import React from 'react';
import { Paper, Typography, Box, Grid } from '@mui/material';
import { TrendingUpRounded, AccountBalanceWalletRounded } from '@mui/icons-material';

export default function FinancialInsights() {
  return (
    <Paper sx={{ p: 4, borderRadius: 6, bgcolor: '#002B2D', color: 'white' }}>
      <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>Financial Insights</Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <Box sx={{ p: 2, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 4 }}>
            <TrendingUpRounded sx={{ color: '#6BFE9C', mb: 1 }} />
            <Typography variant="body2" sx={{ opacity: 0.7 }}>Saving Rate</Typography>
            <Typography variant="h5" sx={{ fontWeight: 800 }}>+12.5%</Typography>
          </Box>
        </Grid>
        
        <Grid item xs={12} sm={6}>
          <Box sx={{ p: 2, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 4 }}>
            <AccountBalanceWalletRounded sx={{ color: '#FFE084', mb: 1 }} />
            <Typography variant="body2" sx={{ opacity: 0.7 }}>Daily Average</Typography>
            <Typography variant="h5" sx={{ fontWeight: 800 }}>$42.00</Typography>
          </Box>
        </Grid>
      </Grid>
      
      <Typography variant="body2" sx={{ mt: 3, opacity: 0.8, lineHeight: 1.6 }}>
        Berdasarkan pola pengeluaranmu, kamu bisa mencapai target "House Downpayment" 
        <strong> 2 bulan lebih cepat</strong> jika konsisten menabung $50 per minggu.
      </Typography>
    </Paper>
  );
}