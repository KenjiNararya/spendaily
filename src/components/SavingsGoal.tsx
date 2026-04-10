"use client";
import React from 'react';
import { Paper, Typography, Box, LinearProgress, AvatarGroup, Avatar } from '@mui/material';
import { HomeRounded } from '@mui/icons-material';

export default function SavingsGoal() {
  return (
    <Paper variant="outlined" sx={{ p: 4, borderRadius: 6, bgcolor: '#F1F4F3', border: '1px solid rgba(189, 200, 200, 0.2)' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Paper sx={{ p: 1.5, borderRadius: 3, display: 'flex', alignItems: 'center' }} elevation={1}>
            <HomeRounded color="primary" />
          </Paper>
          <Box>
            <Typography sx={{ fontWeight: 800 }}>House Downpayment</Typography>
            <Typography variant="caption" sx={{ color: '#707979' }}>Target: Dec 2025</Typography>
          </Box>
        </Box>
        <Typography sx={{ fontWeight: 800, color: '#006D37' }}>74%</Typography>
      </Box>

      <Box sx={{ mb: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="caption" sx={{ fontWeight: 600 }}>$55,500 saved</Typography>
          <Typography variant="caption" sx={{ fontWeight: 800 }}>Goal: $75,000</Typography>
        </Box>
        <LinearProgress 
          variant="determinate" 
          value={74} 
          sx={{ 
            height: 10, 
            borderRadius: 5, 
            bgcolor: 'rgba(0,109,55,0.1)', 
            '& .MuiLinearProgress-bar': { bgcolor: '#006D37' } 
          }} 
        />
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pt: 2, borderTop: '1px solid rgba(0,0,0,0.05)' }}>
        <AvatarGroup max={3}>
          <Avatar sx={{ width: 24, height: 24 }} src="https://i.pravatar.cc/150?u=1" />
          <Avatar sx={{ width: 24, height: 24 }} src="https://i.pravatar.cc/150?u=2" />
        </AvatarGroup>
        <Typography variant="caption" sx={{ fontStyle: 'italic', color: '#707979' }}>Shared with Family Vault</Typography>
      </Box>
    </Paper>
  );
}