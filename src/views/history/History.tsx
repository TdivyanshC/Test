import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
} from "@mui/material";
import HistoryIcon from "@mui/icons-material/History";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";

const History = () => {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const transactionHistory = [
    { id: 1, type: "Buy", token: "YAM", amount: "100", price: "$1.50", date: "2024-01-15", status: "Completed" },
    { id: 2, type: "Sell", token: "BTC", amount: "0.01", price: "$450", date: "2024-01-14", status: "Completed" },
    { id: 3, type: "Stake", token: "ETH", amount: "1", price: "$3200", date: "2024-01-13", status: "Pending" },
    { id: 4, type: "Reward", token: "YAM", amount: "5", price: "$1.50", date: "2024-01-12", status: "Completed" },
  ];

  const portfolioHistory = [
    { date: "2024-01-15", totalValue: "$15,250", change: "+2.5%" },
    { date: "2024-01-14", totalValue: "$14,890", change: "+1.8%" },
    { date: "2024-01-13", totalValue: "$14,630", change: "-0.5%" },
    { date: "2024-01-12", totalValue: "$14,705", change: "+3.2%" },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box sx={{ backgroundColor: "#173039", color: "white", py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h2" align="center" sx={{ mb: 2 }}>
            Transaction & Portfolio History
          </Typography>
          <Typography variant="h6" align="center" sx={{ mb: 4 }}>
            Track your DeFi journey with detailed transaction records and portfolio performance.
          </Typography>
        </Container>
      </Box>

      {/* Tabs Section */}
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs value={tabValue} onChange={handleTabChange} aria-label="history tabs">
            <Tab icon={<HistoryIcon />} label="Transactions" />
            <Tab icon={<TrendingUpIcon />} label="Portfolio" />
            <Tab icon={<AccountBalanceWalletIcon />} label="Analytics" />
          </Tabs>
        </Box>

        {/* Transactions Tab */}
        {tabValue === 0 && (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>
              Transaction History
            </Typography>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Type</TableCell>
                    <TableCell>Token</TableCell>
                    <TableCell>Amount</TableCell>
                    <TableCell>Price</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {transactionHistory.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell>
                        <Chip
                          label={transaction.type}
                          sx={{
                            backgroundColor: transaction.type === "Buy" ? "#00dbe3" : transaction.type === "Sell" ? "#ff9800" : "#4caf50",
                            color: "white"
                          }}
                        />
                      </TableCell>
                      <TableCell>{transaction.token}</TableCell>
                      <TableCell>{transaction.amount}</TableCell>
                      <TableCell>{transaction.price}</TableCell>
                      <TableCell>{transaction.date}</TableCell>
                      <TableCell>
                        <Chip
                          label={transaction.status}
                          sx={{
                            backgroundColor: transaction.status === "Completed" ? "#4caf50" : "#ff9800",
                            color: "white"
                          }}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}

        {/* Portfolio Tab */}
        {tabValue === 1 && (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>
              Portfolio Performance
            </Typography>
            <Grid container spacing={3}>
              {portfolioHistory.map((entry, index) => (
                <Grid item xs={12} md={6} key={index}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6">{entry.date}</Typography>
                      <Typography variant="h4" sx={{ my: 1 }}>
                        {entry.totalValue}
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{ color: entry.change.startsWith("+") ? "green" : "red" }}
                      >
                        {entry.change}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Analytics Tab */}
        {tabValue === 2 && (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>
              Analytics Dashboard
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={4}>
                <Card>
                  <CardContent>
                    <Typography variant="h6">Total Transactions</Typography>
                    <Typography variant="h3">247</Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card>
                  <CardContent>
                    <Typography variant="h6">Portfolio Growth</Typography>
                    <Typography variant="h3" sx={{ color: "green" }}>+15.2%</Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card>
                  <CardContent>
                    <Typography variant="h6">Active Tokens</Typography>
                    <Typography variant="h3">12</Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default History;