import {
  createHashRouter,
  RouteWithRoot,
} from "@vkontakte/vk-mini-apps-router";

export const DEFAULT_VIEW = 'default';
export const DEFAULT_ROOT = 'default_root';

export const PANELS = {
  HOME: 'home',
  ALL_NOTES: 'all-notes',
  CREATE_NOTE: 'create-note',
  FAVORITES: 'favorites',
  EDIT_NOTE: 'edit-note',
};

export const routes: RouteWithRoot[] = [
  {
    path: '/',
    panel: PANELS.HOME,
    view: DEFAULT_VIEW,
    root: DEFAULT_ROOT,
  },
  {
    path: '/all-notes',
    panel: PANELS.ALL_NOTES,
    view: DEFAULT_VIEW,
    root: DEFAULT_ROOT,
  },
  {
    path: '/create-note',
    panel: PANELS.CREATE_NOTE,
    view: DEFAULT_VIEW,
    root: DEFAULT_ROOT,
  },
  {
    path: '/favorites',
    panel: PANELS.FAVORITES,
    view: DEFAULT_VIEW,
    root: DEFAULT_ROOT,
  },
  {
    path: '/edit-note/:id',
    panel: PANELS.EDIT_NOTE,
    view: DEFAULT_VIEW,
    root: DEFAULT_ROOT,
  },
];

export const router = createHashRouter(routes);