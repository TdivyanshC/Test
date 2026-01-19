import React, { FC } from "react";
import { Box, Typography, useTheme } from "@mui/material";
import Container from "@mui/material/Container";
import { FooterLogo } from "../logo/FooterLogo";

const Footer: FC = () => {
  const { breakpoints } = useTheme();
  return (
    <Box
      component="footer"
      sx={{ background: "linear-gradient(to bottom, #173039, #00b4c9)" }}
    >
      <Container sx={{ [breakpoints.up("sm")]: { maxWidth: "1400px" } }}>
        <Box
          sx={{
            textAlign: "left",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2
          }}
        >
          <FooterLogo />
          <Box
            sx={{
              width: "324px",
              height: "45px",
              borderRadius: "6px",
              backgroundColor: "#fff",
              color: "#00c1c9",
              fontSize: "30px",
              lineHeight: "6px",
              fontWeight: "bold",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            HELP
          </Box>
        </Box>
        <Box sx={{ textAlign: "center", color: "white" }}>
          <Typography variant="body2">
            Contact us: support@yamtoken.com | YAMTOKEN Inc.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
