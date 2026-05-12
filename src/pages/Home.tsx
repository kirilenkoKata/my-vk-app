import { useRouteNavigator } from '@vkontakte/vk-mini-apps-router';
import { Group, Box } from '@vkontakte/vkui'; // Используем Box вместо Div
import { Footer } from '../components/Footer';

export const Home = () => {
  const routeNavigator = useRouteNavigator();

  return (
    <>
      <div className="home-container">
        <div className="center-content">
          <Group>
            <Box style={{ textAlign: 'center' }}>
              <h1 className="main-title">Дневник</h1>
              <h2 className="sub-title">Воспоминаний</h2>
              <button
                className="open-button"
                onClick={() => routeNavigator.push('/all-notes')}
              >
                Открыть
              </button>
            </Box>
          </Group>
        </div>
      </div>
      <Footer currentTab="history" />
    </>
  );
};