type AppRoute =
  | "/inicio"
  | "/cursos"
  | "/perfil"
  | "/usuarios"
  | "/cursos/novos";

const pageTitles: Record<AppRoute, string> = {
  "/inicio": "Início",
  "/cursos": "Cursos",
  "/perfil": "Perfil",
  "/usuarios": "Usuários",
  "/cursos/novos": "Novo Curso",
};

export function isAppRoute(path: string): path is AppRoute {
  return path in pageTitles;
}

export default pageTitles;