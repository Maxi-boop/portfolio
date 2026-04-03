import { Outlet } from "react-router";
import NavigationBar from "../components/NavigationBar";
import Footer from "../components/Footer";

export default function MainLayout() {
  //Render the main layout
  return (
    <>
      <NavigationBar />
      <Outlet />
      <Footer />
    </>
  );
}
