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
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";

const Offers = () => {
  const [selectedOffer, setSelectedOffer] = useState<any>(null);
  const [open, setOpen] = useState(false);

  const offers = [
    {
      id: 1,
      title: "YAM Token Launch Bonus",
      description: "Get 10% bonus tokens on your first purchase of YAM tokens.",
      image: "/images/btc-bag-opacity20.png",
      discount: "10%",
      validUntil: "2024-12-31",
      terms: "Valid for new users only. Minimum purchase of 100 YAM tokens."
    },
    {
      id: 2,
      title: "DeFi Staking Rewards",
      description: "Earn up to 15% APY by staking your tokens in our DeFi pools.",
      image: "/images/logo_bt.png",
      discount: "15% APY",
      validUntil: "Ongoing",
      terms: "Staking period minimum 30 days. Rewards paid in YAM tokens."
    },
    {
      id: 3,
      title: "Referral Program",
      description: "Invite friends and earn 5% commission on their transactions.",
      image: "/images/lock-logo.png",
      discount: "5%",
      validUntil: "Ongoing",
      terms: "Commission paid monthly. Unlimited referrals."
    },
  ];

  const handleClickOpen = (offer: any) => {
    setSelectedOffer(offer);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedOffer(null);
  };

  return (
    <Box>
      {/* Hero Section */}
      <Box sx={{ backgroundColor: "#173039", color: "white", py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h2" align="center" sx={{ mb: 2 }}>
            Exclusive Offers & Rewards
          </Typography>
          <Typography variant="h6" align="center" sx={{ mb: 4 }}>
            Unlock special deals, bonuses, and rewards in the YAMTOKEN ecosystem.
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Chip
              icon={<LocalOfferIcon />}
              label="Limited Time Offers"
              sx={{ backgroundColor: "#00dbe3", color: "white", fontSize: "1.2rem", py: 1, px: 2 }}
            />
          </Box>
        </Container>
      </Box>

      {/* Offers Grid Section */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h4" align="center" sx={{ mb: 4 }}>
          Current Offers
        </Typography>
        <Grid container spacing={4}>
          {offers.map((offer) => (
            <Grid item xs={12} md={4} key={offer.id}>
              <Card sx={{ height: "100%", "&:hover": { boxShadow: 6 } }}>
                <CardMedia
                  component="img"
                  height="140"
                  image={offer.image}
                  alt={offer.title}
                />
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    {offer.title}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 2 }}>
                    {offer.description}
                  </Typography>
                  <Chip
                    label={offer.discount}
                    sx={{ backgroundColor: "#00dbe3", color: "white", mb: 2 }}
                  />
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Valid until: {offer.validUntil}
                  </Typography>
                  <Button
                    variant="outlined"
                    fullWidth
                    onClick={() => handleClickOpen(offer)}
                    sx={{ borderColor: "#00dbe3", color: "#00dbe3", "&:hover": { backgroundColor: "#00dbe3", color: "white" } }}
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Call to Action Section */}
      <Box sx={{ backgroundColor: "#f2f5f5", py: 6 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" align="center" sx={{ mb: 2 }}>
            Ready to Claim Your Rewards?
          </Typography>
          <Typography variant="h6" align="center" sx={{ mb: 4 }}>
            Join YAMTOKEN today and start benefiting from our exclusive offers.
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Button
              variant="contained"
              size="large"
              sx={{ backgroundColor: "#00dbe3", "&:hover": { backgroundColor: "#00b4c9" } }}
            >
              Get Started
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Offer Details Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>{selectedOffer?.title}</DialogTitle>
        <DialogContent>
          <Typography variant="body1" sx={{ mb: 2 }}>
            {selectedOffer?.description}
          </Typography>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Terms & Conditions:
          </Typography>
          <Typography variant="body2">
            {selectedOffer?.terms}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
          <Button variant="contained" sx={{ backgroundColor: "#00dbe3" }}>
            Claim Offer
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Offers;