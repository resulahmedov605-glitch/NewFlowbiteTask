import React from "react";
import NavbarComponent from "./Components/Navbar";
import { TabComponent } from "./Components/Tabs";
import { SideBarComponent } from "./Components/SideBar";
import { BreadcrumbComponent } from "./Components/BreadCrumb";
import ResponsiveGrid from "./Components/GridCards";
import BottomNavigationComponent from "./Components/BottomNavigation";
import { FooterComponent } from "./Components/Footer";

const App = () => {
  return (
    <div className="w-full h-screen items-center flex max-w-360 mx-auto flex-col gap-7">
      <NavbarComponent />
      <div className="w-full flex justify-start">
        <BreadcrumbComponent />
      </div>
      <div className="flex w-full justify-start">
        <TabComponent />
      </div>
      <div className="flex gap-x-5">
        <SideBarComponent />
        <ResponsiveGrid />
      </div>
      <div className="mt-10">
        <BottomNavigationComponent />
      </div>
      <FooterComponent />
    </div>
  );
};

export default App;
