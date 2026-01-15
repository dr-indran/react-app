import { Container, Row, Col } from 'react-bootstrap';
import { Button, Paper, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import ButtonGroup from '@mui/material/ButtonGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';


function MixedUI() {
  return (
    <Container className="mt-4">
      <Row>
        <Col md={6}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h5">
              Mixed UI Example
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              Bootstrap layout + Material UI components
              
<Checkbox label="Blue" defaultChecked/>
<Checkbox label="Red" />
<Checkbox label="White" />

<FormGroup>
      <FormControlLabel control={<Checkbox />} label="Option 1" />
      <FormControlLabel control={<Checkbox />} label="Option 2" />
      <FormControlLabel control={<Checkbox />} label="Option 3" />
      <FormControlLabel control={<Checkbox />} label="Option 4" />
    </FormGroup>

    <div>
      <label><input type="checkbox" /> Option 1</label><br />
      <label><input type="checkbox" /> Option 2</label><br />
      <label><input type="checkbox" /> Option 3</label><br />
      <label><input type="checkbox" /> Option 4</label>
    </div>

    <ButtonGroup variant="outlined" aria-label="Basic button group">
  <Button>One-1</Button>
  <Button>Two-2</Button>
  <Button>Three-3</Button>
</ButtonGroup>

              <Box component="section" sx={{ p: 2, border: '1px dashed grey' }}>
      This Box renders as an HTML section element.
    </Box>


            </Typography>
            <Button variant="contained">
              Material Button
            </Button>
          </Paper>
        </Col>
      </Row>
    </Container>
  );
}

export default MixedUI;
