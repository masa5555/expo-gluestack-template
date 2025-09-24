import { ScreenContent } from 'components/ScreenContent';
import { StatusBar } from 'expo-status-bar';

import './global.css';
import { GluestackUIProvider } from './components/ui/gluestack-ui-provider';
import { Tab1 } from 'features/tab1';

export default function App() {
  return (
    <GluestackUIProvider>
      <ScreenContent title="Home" path="App.tsx"></ScreenContent>
      <StatusBar style="auto" />
      <Tab1 />
    </GluestackUIProvider>
  );
}
