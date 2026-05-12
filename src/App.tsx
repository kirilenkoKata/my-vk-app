import { useActiveVkuiLocation } from "@vkontakte/vk-mini-apps-router";
import { Home } from "./pages/Home";
import { AllNotes } from "./pages/AllNotes";
import { CreateNote } from "./pages/CreateNote";
import { Favorites } from "./pages/Favorites";
import { EditNote } from "./pages/EditNote";
import { PANELS } from "./router";
import './styles.css';

export const App = () => {
  const { panel = PANELS.HOME } = useActiveVkuiLocation();

  const renderPage = () => {
    switch (panel) {
      case PANELS.HOME:
        return <Home />;
      case PANELS.ALL_NOTES:
        return <AllNotes />;
      case PANELS.CREATE_NOTE:
        return <CreateNote />;
      case PANELS.FAVORITES:
        return <Favorites />;
      case PANELS.EDIT_NOTE:
        return <EditNote />;
      default:
        return <Home />;
    }
  };

  return <div className="app">{renderPage()}</div>;
};