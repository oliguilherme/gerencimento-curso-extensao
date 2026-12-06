type AppRoute =
  | "/inicio"
  | "/cursos"
  | "/perfil"
  | "/usuarios";

const pageTitles: Record<AppRoute, string> = {
  "/inicio": "Início",
  "/cursos": "Cursos",
  "/perfil": "Perfil",
  "/usuarios": "Usuários",
};

export function isAppRoute(path: string): path is AppRoute {
  return path in pageTitles;
}

export default pageTitles;