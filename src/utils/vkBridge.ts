import bridge from '@vkontakte/vk-bridge';

export const initVKBridge = async () => {
  try {
    await bridge.send('VKWebAppInit', {});
    console.log('✅ VK Bridge инициализирован');
    return true;
  } catch (error) {
    console.error('❌ Ошибка инициализации VK Bridge:', error);
    return false;
  }
};

export const getLaunchParams = async () => {
  try {
    const data = await bridge.send('VKWebAppGetLaunchParams', {});
    return data;
  } catch (error) {
    console.error('Ошибка получения параметров:', error);
    return null;
  }
};

export const showAlert = (message: string) => {
  // Простой способ
  alert(message);
  
  // Или через VK (если нужно именно нативное окно VK)
  // bridge.send('VKWebAppShowNativeAds', { 
  //   title: 'Уведомление', 
  //   text: message 
  // });
};

export const closeApp = () => {
  bridge.send('VKWebAppClose', { status: 'success' });
};

export default bridge;