
import React, { useMemo, useState } from "react";

import {
  Box,
  Typography,
  Paper,
  TextField,
  MenuItem,
  Button,
  Grid,
  AppBar,
  Toolbar
} from "@mui/material";

import {
  AttachMoney,
  ShoppingCart,
  Inventory,
  People,
  Refresh
} from "@mui/icons-material";

import StatCard from "./StatCard";
import Charts from "./Charts";
import RecentOrders from "./RecentOrders";

// Sample order data
const initialOrders = [
  { id: "ORD001", customer: "Rahul", category: "Electronics", date: "2026-12-01", amount: 25000, status: "Completed" },
  { id: "ORD002", customer: "Priya", category: "Fashion", date: "2026-12-02", amount: 4500, status: "Processing" },
  { id: "ORD003", customer: "Amit", category: "Home", date: "2026-12-03", amount: 8000, status: "Pending" },
  { id: "ORD004", customer: "Sneha", category: "Beauty", date: "2026-12-04", amount: 2500, status: "Completed" },
  { id: "ORD005", customer: "Rohan", category: "Electronics", date: "2026-12-05", amount: 35000, status: "Cancelled" },
  { id: "ORD006", customer: "Anjali", category: "Fashion", date: "2026-12-06", amount: 6000, status: "Completed" },
  { id: "ORD007", customer: "Karan", category: "Home", date: "2026-12-07", amount: 12000, status: "Processing" },
  { id: "ORD008", customer: "Neha", category: "Beauty", date: "2026-12-08", amount: 3500, status: "Pending" },
  { id: "ORD009", customer: "Arjun", category: "Electronics", date: "2026-12-09", amount: 18000, status: "Completed" },
  { id: "ORD010", customer: "Meera", category: "Fashion", date: "2026-12-10", amount: 7500, status: "Completed" }
];

const categories = [
  "All",
  "Electronics",
  "Fashion",
  "Home",
  "Beauty"
];

const statuses = [
  "All",
  "Completed",
  "Processing",
  "Pending",
  "Cancelled"
];

export default function Dashboard() {
  const [orders] = useState(initialOrders);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");

  // Apply filters
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const dateMatch =
        (!startDate || order.date >= startDate) &&
        (!endDate || order.date <= endDate);

      const categoryMatch =
        category === "All" || order.category === category;

      const statusMatch =
        status === "All" || order.status === status;

      return dateMatch && categoryMatch && statusMatch;
    });
  }, [orders, startDate, endDate, category, status]);

  // Calculate dashboard statistics
  const revenue = filteredOrders
    .filter(order => order.status === "Completed")
    .reduce((total, order) => total + order.amount, 0);

  const sales = filteredOrders.filter(
    order => order.status === "Completed"
  ).length;

  const totalOrders = filteredOrders.length;

  const customers = new Set(
    filteredOrders.map(order => order.customer)
  ).size;

  // Line chart data
  const trendData = Object.values(
    filteredOrders.reduce((acc, order) => {
      if (!acc[order.date]) {
        acc[order.date] = {
          date: order.date.slice(5),
          revenue: 0,
          sales: 0
        };
      }

      if (order.status === "Completed") {
        acc[order.date].revenue += order.amount;
        acc[order.date].sales += 1;
      }

      return acc;
    }, {})
  );

  // Pie chart data
  const statusData = statuses.slice(1).map((item) => ({
    name: item,
    value: filteredOrders.filter(
      order => order.status === item
    ).length
  }));

  // Reset all filters
  const resetFilters = () => {
    setStartDate("");
    setEndDate("");
    setCategory("All");
    setStatus("All");
  };

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#F4F6FA" }}>

      {/* Navigation Bar */}
      <AppBar position="static" sx={{ backgroundColor: "#172554" }}>
        <Toolbar>
          <Inventory sx={{ mr: 2 }} />
          <Typography variant="h6" fontWeight="bold">
            Order Management Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: { xs: 2, md: 4 } }}>

        {/* Dashboard Heading */}
        <Typography variant="h4" fontWeight="bold">
          Dashboard Overview
        </Typography>

        <Typography color="text.secondary" mb={3}>
          Monitor your business performance and orders.
        </Typography>

        {/* Filters */}
        <Paper sx={{ p: 2.5, borderRadius: 3, mb: 3 }}>
          <Typography variant="h6" mb={2} fontWeight="bold">
            Filter Orders
          </Typography>

          <Grid container spacing={2} alignItems="center">

            <Grid item xs={12} sm={6} md={2.5}>
              <TextField
                fullWidth
                type="date"
                label="Start Date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
                size="small"
              />
            </Grid>

            <Grid item xs={12} sm={6} md={2.5}>
              <TextField
                fullWidth
                type="date"
                label="End Date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
                size="small"
              />
            </Grid>

            <Grid item xs={12} sm={6} md={2.5}>
              <TextField
                select
                fullWidth
                label="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                size="small"
              >
                {categories.map(item => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} sm={6} md={2.5}>
              <TextField
                select
                fullWidth
                label="Status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                size="small"
              >
                {statuses.map(item => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} md={2}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<Refresh />}
                onClick={resetFilters}
              >
                Reset
              </Button>
            </Grid>

          </Grid>
        </Paper>

        {/* Statistics Widgets */}
        <Grid container spacing={2.5} mb={3}>

          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Total Revenue"
              value={`₹${revenue.toLocaleString("en-IN")}`}
              icon={<AttachMoney />}
              color="#2563EB"
              change="Completed orders"
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Total Sales"
              value={sales}
              icon={<ShoppingCart />}
              color="#16A34A"
              change="Completed sales"
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Total Orders"
              value={totalOrders}
              icon={<Inventory />}
              color="#F59E0B"
              change="Filtered orders"
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Total Customers"
              value={customers}
              icon={<People />}
              color="#9333EA"
              change="Unique customers"
            />
          </Grid>

        </Grid>

        {/* Charts */}
        <Box mb={3}>
          <Charts
            trendData={trendData}
            statusData={statusData}
          />
        </Box>

        {/* Recent Orders */}
        <RecentOrders
          orders={[...filteredOrders].reverse()}
        />

        <Typography
          textAlign="center"
          color="text.secondary"
          mt={3}
          variant="body2"
        >
          © 2026 Order Management System | React Dashboard
        </Typography>

      </Box>
    </Box>
  );
}
