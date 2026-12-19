import { Route } from "@angular/router";
import { buildPlatformShellRoutes } from "@mercatura/templates";
import { MARKET_BACK_NAV_ITEM } from "./nav.config";
import { HEADER } from "./HEADER";
import { PAGES } from "../pages/PAGES";

export const marketBackBuildRoutes: Route[] = buildPlatformShellRoutes(
    {
        navItems: MARKET_BACK_NAV_ITEM,
        brandName: 'Market',
        brandLogo: 'assets/logo/market-logo.svg',
        headerConfig: HEADER,      
    },
    PAGES,
);