import { Box, Button, Typography } from "@mui/material";


function Question() {
  return (
    <>
      <Box sx={{ maxWidth: 900, mx: "auto", px: 2, mt: 4 }}>
        <Typography variant="h3" gutterBottom sx={{ textAlign: "center", marginBottom:3 }}>
          Question 1
        </Typography>
        <Typography variant="body1" gutterBottom sx={{marginBottom: 3}}>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Id fugiat
          quidem autem amet pariatur reiciendis, architecto tempora inventore at
          facere dolore distinctio culpa, quaerat, sequi adipisci placeat vitae
          ea ducimus?
        </Typography>
        <Box sx={{ mb: 3 }}>
          <Button variant="contained" fullWidth sx={{ mb: 2 }}>
            True
          </Button>
          <Button variant="contained" fullWidth>
            False
          </Button>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="body1">Score: 2/10</Typography>
          <Typography variant="body2">Timer: 0:07</Typography>
        </Box>
      </Box>
    </>
  );
}

export default Question;
