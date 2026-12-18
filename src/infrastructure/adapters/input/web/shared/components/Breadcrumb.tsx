import { generatePath, Link, useParams } from "react-router";
import { Fragment } from "react";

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
  const params = useParams();

  if (breadcrumbs.length <= 1) return null;

  return (
    <ShadcnBreadcrumb>
      <BreadcrumbList className="gap-2">
        {breadcrumbs.map((item, index) => {
          const isLast = index === breadcrumbs.length - 1;

          return (
            <Fragment key={item.id}>
              <BreadcrumbItem className="gap-2">
                {isLast ? (
                  <BreadcrumbPage className="font-semibold text-foreground">
                    {item.label}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link
                      to={generatePath(item.path, params)}
                      className="text-muted-foreground transition-colors hover:text-emerald-700"
                    >
                      {item.label}
                    </Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {!isLast && <BreadcrumbSeparator />}
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </ShadcnBreadcrumb>
  );
}
