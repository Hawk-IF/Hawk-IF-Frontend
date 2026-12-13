import { Link } from "react-router";

import {
  Breadcrumb as ShadcnBreadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@web/shared/components/ui/breadcrumb";

import { useRoutes } from "@web/shared/contexts/RoutesContext";

export default function Breadcrumb() {
  const { breadcrumbs } = useRoutes();

  if (breadcrumbs.length <= 1) return null;

  return (
    <ShadcnBreadcrumb>
      <BreadcrumbList className="gap-2">
        {breadcrumbs.map((item, index) => {
          const isLast = index === breadcrumbs.length - 1;

          return (
            <BreadcrumbItem key={item.id} className="gap-2">
              {isLast ? (
                <BreadcrumbPage className="font-semibold text-foreground">
                  {item.label}
                </BreadcrumbPage>
              ) : (
                <BreadcrumbLink asChild>
                  <Link
                    to={item.path}
                    className="text-muted-foreground transition-colors hover:text-emerald-700"
                  >
                    {item.label}
                  </Link>
                </BreadcrumbLink>
              )}

              {!isLast && <BreadcrumbSeparator />}
            </BreadcrumbItem>
          );
        })}
      </BreadcrumbList>
    </ShadcnBreadcrumb>
  );
}
