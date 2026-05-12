import { createHashRouter, RouteWithRoot } from "@vkontakte/vk-mini-apps-router";

export const DEFAULT_VIEW = 'default_view';

export const PANELS = {
  HOME: 'home',
  ALL_NOTES: 'all-notes',
  CREATE_NOTE: 'create-note',
  FAVORITES: 'favorites',
  EDIT_NOTE: 'edit-note',
};

export const routes: RouteWithRoot[] = [
  {
    path: "/",
    panel: PANELS.HOME,
    view: DEFAULT_VIEW,
    root: "default_root",
  },
  {
    path: "/all-notes",
    panel: PANELS.ALL_NOTES,
    view: DEFAULT_VIEW,
    root: "default_root",
  },
  {
    path: "/create-note",
    panel: PANELS.CREATE_NOTE,
    view: DEFAULT_VIEW,
    root: "default_root",
  },
  {
    path: "/favorites",
    panel: PANELS.FAVORITES,
    view: DEFAULT_VIEW,
    root: "default_root",
  },
  {
    path: "/edit-note/:id",
    panel: PANELS.EDIT_NOTE,
    view: DEFAULT_VIEW,
    root: "default_root",
  },
];

export const router = createHashRouter(routes);