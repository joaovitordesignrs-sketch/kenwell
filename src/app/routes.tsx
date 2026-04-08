import { createBrowserRouter } from 'react-router';
import { MainApp } from './MainApp';
import { DesignTokens } from './components/shared/DesignTokens';
import { DesignKit } from './components/shared/DesignKit';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainApp,
  },
  {
    path: '/designtokens',
    Component: DesignTokens,
  },
  {
    path: '/designsystem',
    Component: DesignKit,
  },
]);
