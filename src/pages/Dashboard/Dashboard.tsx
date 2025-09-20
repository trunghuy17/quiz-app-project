import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import type { ICategory } from "../../types";

function Dashboard() {
  const [categories, setCategories] = useState<ICategory[]>([]);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch("https://opentdb.com/api_category.php");
        const data = await res.json();
        setCategories(data.trivia_categories);
      } catch (err) {}
    }
    fetchCategories();
  }, []);

  const navigate = useNavigate();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    navigate("/question");
  }

  return (
    <>
      <Box sx={{ maxWidth: 900, mx: "auto", px: 2, mt: 4 }}>
        <Typography variant="h3" gutterBottom align="center">
          Quiz App
        </Typography>
        <form onSubmit={submit}>
          <FormControl fullWidth style={{ marginBottom: "15px" }}>
            <InputLabel id="category">Category</InputLabel>
            <Select
              labelId="category"
              id="category"
              // value={category}
              label="Category"
            >
              {categories.map((category) => (
                <MenuItem key={category.id} value={category.id}>
                  {category.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth style={{ marginBottom: "15px" }}>
            <InputLabel id="difficulty">Difficulty</InputLabel>
            <Select
              labelId="difficulty"
              id="difficulty"
              // value={age}
              label="Difficulty"
              // onChange={handleChange}
            >
              <MenuItem value="easy">Easy</MenuItem>
              <MenuItem value="medium">Medium</MenuItem>
              <MenuItem value="hard">Hard</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth style={{ marginBottom: "15px" }}>
            <InputLabel id="type">Type</InputLabel>
            <Select
              labelId="type"
              id="type"
              // value={category}
              label="Type"
            >
              <MenuItem value="multiple">Multiple Choice</MenuItem>
              <MenuItem value="boolean">True/False</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth style={{ marginBottom: "15px" }}>
            <TextField id="amount" label="Amount" variant="outlined" />
          </FormControl>
          <Box sx={{ textAlign: "center" }}>
            <Button type="submit" variant="contained">
              GET STARTED
            </Button>
          </Box>
        </form>
      </Box>
    </>
  );
}

export default Dashboard;
