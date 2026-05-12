// src/AppConfig.tsx
import { useActiveVkuiLocation } from '@vkontakte/vk-mini-apps-router';
import { View, Panel } from '@vkontakte/vkui';
import { Home } from './pages/Home';
import { CreateNote } from './pages/CreateNote';
import { AllNotes } from './pages/AllNotes';
import { Favorites } from './pages/Favorites';

export const AppConfig = () => {
  const { panel } = useActiveVkuiLocation();

  return (
    <View activePanel={panel || 'home'} id="default_view">
      <Panel id="home">
        <Home />
      </Panel>
      
      <Panel id="create-note">
        <CreateNote />
      </Panel>

      <Panel id="all-notes">
        <AllNotes />
      </Panel>

      <Panel id="favorites">
        <Favorites />
      </Panel>
    </View>
  );
};