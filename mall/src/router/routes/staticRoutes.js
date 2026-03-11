/**
 * 静态路由配置
 */
export const staticRoutes = [
    {
        path: "/main",
        component: () => import("@/layout/Layout.vue"),
        meta: { requiresAuth: true },
        children: [
            {
                path: '/admin',
                name: 'Admin',
                component: () => import("@views/admin/index.vue"),
                meta: { title: '管理员信息'}
            },
            {
                path: '/users',
                name: 'Users',
                component: () => import("@views/users/index.vue"),
                meta: { title: '用户信息'}
            },
            {
                path: '/goods',
                name: 'Goods',
                component: () => import("@views/goods/index.vue"),
                meta: { title: '商品管理' }
            },
            {
                path: '/orders',
                name: 'Orders',
                component: () => import("@views/orders/index.vue"),
                meta: { title: '订单列表' },
            }
        ]
    },
    {
        path: '/login',
        name: "Login",
        component: () => import("@views/login/index.vue")
    },
    {
        path: '/404',
        component: () => import("@views/exception/404.vue")
    },
    {
        path: '/:pathMatch(.*)*',
        redirect: '/login'
    }
]