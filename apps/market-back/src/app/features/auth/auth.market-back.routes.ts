import { Route } from '@angular/router';
import { buildAuthDefaultRoutes } from '@mercatura/templates';

export const authMarketBackRoutes: Route[] = buildAuthDefaultRoutes({
    loginRedirectTo: '/dashboard',
    registerRedirectTo: '/dashboard',
    loginPath: 'seller/login',
    registerPath: 'seller/register',
});

