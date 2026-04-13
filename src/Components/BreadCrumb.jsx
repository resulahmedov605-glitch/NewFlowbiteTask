
"use client";

import { Breadcrumb, BreadcrumbItem } from "flowbite-react";
import { HiHome } from "react-icons/hi";

export function BreadcrumbComponent() {
  return (
    <Breadcrumb aria-label="Default breadcrumb example" className="w-fit bg-gray-50 dark:bg-gray-800 rounded-lg p-2">
      <BreadcrumbItem href="#" icon={HiHome}>
        Home
      </BreadcrumbItem>
      <BreadcrumbItem href="#">Projects</BreadcrumbItem>
      <BreadcrumbItem>Flowbite React</BreadcrumbItem>
    </Breadcrumb>
  );
}
