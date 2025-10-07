import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import StatusContextProvider from '@store/StatusContextProvider';
import Title from '@components/Title';
import TextBox from '@components/TextBox';
import Stats from '@components/Stats';
import ActionButtons from '@components/ActionButtons';

import '@styles/global.css';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StatusContextProvider>
      <Title />
      <TextBox />
      <Stats />
      <ActionButtons />
    </StatusContextProvider>
  </StrictMode>
)
