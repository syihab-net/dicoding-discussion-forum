import { ThemeProvider } from 'styled-components';
import AppRouter from './ui/router/appRouter';
import { appTheme } from './ui/theme/theme';
import './App.css';

const App = () => {
  return (
    <ThemeProvider theme={appTheme}>
      <AppRouter />
    </ThemeProvider>
  );
};

export default App;
