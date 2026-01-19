import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  TextField,
  Chip,
  Avatar,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

const Explore = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const trendingTokens = [
    { name: "Bitcoin", symbol: "BTC", price: "$45,000", change: "+2.5%", image: "/images/btc-bag-opacity20.png" },
    { name: "Ethereum", symbol: "ETH", price: "$3,200", change: "+1.8%", image: "/images/logo_bt.png" },
    { name: "YAM Token", symbol: "YAM", price: "$1.50", change: "+5.0%", image: "/images/lock-logo.png" },
  ];

  const categories = ["All", "DeFi", "NFT", "Gaming", "Metaverse"];

  return (
    <Box>
      {/* Hero Section */}
      <Box sx={{ backgroundColor: "#173039", color: "white", py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h2" align="center" sx={{ mb: 2 }}>
            Explore the DeFi Universe
          </Typography>
          <Typography variant="h6" align="center" sx={{ mb: 4 }}>
            Discover trending tokens, explore categories, and dive into the world of decentralized finance.
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <TextField
              variant="outlined"
              placeholder="Search tokens, projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: <SearchIcon sx={{ mr: 1, color: "white" }} />,
                sx: { color: "white", "& .MuiOutlinedInput-notchedOutline": { borderColor: "white" } },
              }}
              sx={{ width: "50%", minWidth: 300 }}
            />
          </Box>
        </Container>
      </Box>

      {/* Categories Section */}
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h4" align="center" sx={{ mb: 3 }}>
          Categories
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "center", gap: 2, flexWrap: "wrap" }}>
          {categories.map((category) => (
            <Chip
              key={category}
              label={category}
              clickable
              sx={{ backgroundColor: "#00dbe3", color: "white" }}
            />
          ))}
        </Box>
      </Container>

      {/* Trending Tokens Section */}
      <Box sx={{ backgroundColor: "#f2f5f5", py: 6 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" align="center" sx={{ mb: 4 }}>
            <TrendingUpIcon sx={{ mr: 1, verticalAlign: "middle" }} />
            Trending Tokens
          </Typography>
          <Grid container spacing={4}>
            {trendingTokens.map((token) => (
              <Grid item xs={12} md={4} key={token.symbol}>
                <Card sx={{ height: "100%", "&:hover": { boxShadow: 6 } }}>
                  <CardMedia
                    component="img"
                    height="140"
                    image={token.image}
                    alt={token.name}
                  />
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                      <Avatar src={token.image} sx={{ mr: 2 }} />
                      <Box>
                        <Typography variant="h6">{token.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {token.symbol}
                        </Typography>
                      </Box>
                    </Box>
                    <Typography variant="h5" sx={{ mb: 1 }}>
                      {token.price}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: token.change.startsWith("+") ? "green" : "red" }}
                    >
                      {token.change}
                    </Typography>
                    <Button variant="contained" fullWidth sx={{ mt: 2, backgroundColor: "#00dbe3" }}>
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default Explore;