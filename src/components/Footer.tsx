import { useRouteNavigator } from "@vkontakte/vk-mini-apps-router";
import { Icon28AddSquareOutline, Icon28BookmarkOutline ,Icon28ListOutline} from "@vkontakte/icons";

interface FooterProps {
  currentTab: 'history' | 'create' | 'favorites';
}

export const Footer = ({ currentTab }: FooterProps) => {
  const routeNavigator = useRouteNavigator();

  return (
    <div className="bottom-navbar">
      <button 
        className={`nav-item ${currentTab === 'history' ? 'active' : ''}`}
        onClick={() => routeNavigator.push("/all-notes")}
      >
        <Icon28ListOutline />
        <span>История</span>
      </button>
      
      <button 
        className={`nav-item ${currentTab === 'create' ? 'active' : ''}`}
        onClick={() => routeNavigator.push("/create-note")}
      >
        <Icon28AddSquareOutline/>
        <span>Создать</span>
      </button>
      
      <button 
        className={`nav-item ${currentTab === 'favorites' ? 'active' : ''}`}
        onClick={() => routeNavigator.push("/favorites")}
      >
        <Icon28BookmarkOutline />
        <span>Избранное</span>
      </button>
    </div>
  );
};