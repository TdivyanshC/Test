import React from "react";
import { Box, Container, Typography, Grid, Card, CardContent } from "@mui/material";
import Title from "../../components/text/Title";

const Landing = () => {
  return (
    <Box>
      {/* Hero Section with Product Image and Description */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Title title="Welcome to YAMTOKEN" />
            <Typography variant="h5" sx={{ mt: 2, mb: 4 }}>
              YAMTOKEN is an innovative DeFi platform inspired by Yam on RealT, designed to make decentralized finance accessible and efficient. Our platform enables seamless token transactions, smart contract integrations, and a user-friendly marketplace for buying and selling digital assets.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="/images/btc-bag-opacity20.png"
              alt="YAMTOKEN Product Image"
              sx={{ width: "100%", maxWidth: 400, height: "auto" }}
            />
          </Grid>
        </Grid>
      </Container>

      {/* Features Section */}
      <Box sx={{ backgroundColor: "#f2f5f5", py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" align="center" sx={{ mb: 4 }}>
            Key Features
          </Typography>
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Card sx={{ height: "100%" }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Decentralized Transactions
                  </Typography>
                  <Typography>
                    Experience secure and transparent token transactions powered by blockchain technology, ensuring trust and efficiency in every trade.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ height: "100%" }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Smart Contract Integration
                  </Typography>
                  <Typography>
                    Leverage advanced smart contracts for automated and reliable execution of agreements, reducing intermediaries and costs.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ height: "100%" }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    User-Friendly Marketplace
                  </Typography>
                  <Typography>
                    Browse and trade tokens in an intuitive marketplace designed for both beginners and experienced users in the DeFi space.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default Landing;