import { Route } from '@angular/router';
import { authMarketBackRoutes } from './features/auth/auth.market-back.routes';
import { marketBackBuildRoutes } from './features/platform-build/platform-build.routes';
import { authGuard } from './core/guards/auth/auth.guard';

export const appRoutes: Route[] = [
    {
        path: 'auth',
        children: authMarketBackRoutes,
    },
    {
        path: '',
        canActivate: [authGuard],
        children: marketBackBuildRoutes,
    },
    {
        path: '**',
        redirectTo: 'auth/login',
    }
];
