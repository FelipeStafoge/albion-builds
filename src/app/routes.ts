import Home from "./modules/Home";
import Profile from "./modules/Profile";

const allApplicationRoutes = [
  {
    key: "homeKey",
    path: "/",
    component: Home,
  },
  {
    key: "profilekey",
    path: "/profile",
    component: Profile,
  },
  {
    key: "createNewBuild",
    path: "/builds/new",
    component: Profile,
  },
];

export default allApplicationRoutes;
