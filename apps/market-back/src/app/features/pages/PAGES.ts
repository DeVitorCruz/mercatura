import { Route } from "@angular/router";
import { buildProfileRoutes } from "@mercatura/templates";
import { permissionGuard } from "@mercatura/shop/data";

export const PAGES: Route[] = [
    {
        path: 'dashboard',
        loadComponent: () => import('@mercatura/ui').then(m => m.PlaceholderComponent), data: { title: 'Coming Soon', paragraph: 'This page is under construction.', sgvIcon: { name: 'balloon', size: 16, }, },
    },
    {
        path: 'profile',
        children: buildProfileRoutes({ redirectAfterSave: '/dashboard', }),
    },
    {
        path: 'products',
        loadComponent: () => 
            import('./products/product-list/product-list.component')
                .then(m => m.ProductListComponent),
    },
    {
        path: 'products/new',
        canActivate: [permissionGuard],
        loadComponent: () => 
            import('./products/product-form/product-form.component')
                .then(m => m.ProductFormComponent),
        data: { 
            permissions: ['products.create'], 
            redirectTo: '/dashboard', 
        },
    },
    {
        path: 'products/:id/edit',
        canActivate: [permissionGuard],
        loadComponent: () =>
            import('./products/product-form/product-form.component')
                .then(m => m.ProductFormComponent),
        data: {
            permissions: ['products.edit-own', 'products.edit-any'],
            redirectTo: '/dashboard',
        },
    },
    {
        path: '403',
        loadComponent: () => 
            import('@mercatura/ui')
                .then(m => m.ForbiddenComponent),
    },
];