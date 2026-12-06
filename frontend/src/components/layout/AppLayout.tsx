import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import pageTitles, { isAppRoute } from "../../constants/pageTitle";

export default function AppLayout() {
  const location = useLocation(); //localização atual do usuario na pagina

  const pageTitle = isAppRoute(location.pathname)
    ? pageTitles[location.pathname]
    : "Página";

  return (
    <div className="flex min-h-screen bg-page">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header pageTitle={pageTitle} />

        <main className="flex-1 px-6 py-7 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
