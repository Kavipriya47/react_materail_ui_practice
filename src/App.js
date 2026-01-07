import './App.css';
import { Container} from '@mui/material';
import React from 'react';
// import InsertEmoticonIcon from '@mui/icons-material/InsertEmoticon';
// import Card from '@mui/material/Card';
// import CardContent from '@mui/material/CardContent';

// import BasicButtons from './Ui/BasicButton';
// import ColorButtons from './Ui/BasicButton2';
// import ImageAvatars from './Ui/ImageAvatar';
// import BasicSwitches from './Ui/Switch.js';
import MiniDrawer from './Ui/Drawer.js';
import RecipeReviewCard from './Ui/Card.js';
// import DrawerAppBar from './Ui/ResponsiveAppBar.js';
function App() {
  return (
    <>
      {/* MiniDrawer should be OUTSIDE the Container */}
      <MiniDrawer />

      <Container>
        <RecipeReviewCard />
        {/* <BasicButtons />
        <BasicSwitches />
        <ColorButtons />
        <Switch />
        <Avatar />
        <ImageAvatars />
        <Card><CardContent /></Card>
        <InsertEmoticonIcon /> */}
      </Container>
    </>
  );
}

export default App;
