import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";

export default function StatCard({ title, value, icon, color, change }) {
  return (
    <Card sx={{
      borderRadius: 3,
      boxShadow: "0 3px 15px rgba(0,0,0,0.06)",
      height: "100%"
    }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between">
          <Box>
            <Typography color="text.secondary" variant="body2">
              {title}
            </Typography>
            <Typography variant="h4" fontWeight="bold" mt={1}>
              {value}
            </Typography>
            <Typography color="success.main" variant="body2" mt={1}>
              {change}
            </Typography>
          </Box>

          <Box sx={{
            backgroundColor: color,
            color: "white",
            width: 48,
            height: 48,
            borderRadius: 3,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 25
          }}>
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}