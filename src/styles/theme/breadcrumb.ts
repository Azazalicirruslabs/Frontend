export type BreadcrumbItem = {
  label?: string;
  href?: string;
};

export type AppBreadcrumbProps = {
  items: BreadcrumbItem[];
};
