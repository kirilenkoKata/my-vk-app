// main.tsx
import bridge from '@vkontakte/vk-bridge';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from "@vkontakte/vk-mini-apps-router";
import { ConfigProvider, AdaptivityProvider, AppRoot } from "@vkontakte/vkui";
import { router } from "./routes";
import { App } from "./App";
import './styles/global.css'; // ← этот должен быть
import './styles.css'; // ← добавь этот, он нужен для дополнительных стилей

// Дожидаемся подтверждения от платформы VK и только потом рендерим приложение
bridge.send('VKWebAppInit').then(() => {
  const root = createRoot(document.getElementById('root')!);
  root.render(
    <ConfigProvider>
      <AdaptivityProvider>
        <AppRoot>
          <RouterProvider router={router}>
            <App />
          </RouterProvider>
        </AppRoot>
      </AdaptivityProvider>
    </ConfigProvider>
  );
}).catch((error) => {
  console.error('Ошибка инициализации VK Bridge:', error);
  // Даже при ошибке пробуем запустить приложение
  const root = createRoot(document.getElementById('root')!);
  root.render(
    <ConfigProvider>
      <AdaptivityProvider>
        <AppRoot>
          <RouterProvider router={router}>
            <App />
          </RouterProvider>
        </AppRoot>
      </AdaptivityProvider>
    </ConfigProvider>
  );
});