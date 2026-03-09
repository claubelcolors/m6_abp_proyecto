import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { useLoginStore } from '@/stores/login.store.js'
// import { createPinia, setActivePinia } from 'pinia'

// Inicializa Pinia para usar stores fuera de componentes
// const pinia = createPinia()
// setActivePinia(pinia)

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { requiresAuth: false },
    },
    {
      path: '/login/:message?/:color?',
      name: 'login',
      props: true,
      component: () => import('../views/LoginView.vue'),
      meta: { requiresAuth: false },
    },
    {
      path: '/books',
      alias: ['/libros'],
      name: 'books',
      component: () => import('../views/BooksView.vue'),
      meta: { requiresAuth: false },
    },
    {
      path: '/book/:id/:titulo/:autor/:categoria',
      alias: ['/libro/:id/:titulo/:autor/:categoria'],
      name: 'book-detail',
      component: () => import('../views/BookDetailView.vue'),
      props: true,
      meta: { requiresAuth: false },
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('../views/ProfileView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('../views/NotFoundView.vue'),
      meta: { requiresAuth: false },
    },
  ],
})

//GUARD NAVIGATION
// https://router.vuejs.org/guide/advanced/navigation-guards.html

router.beforeEach((to, from) => {
  const loginStore = useLoginStore()
  const sesion = loginStore.sesion
  const user = loginStore.currentUser

  // Protege rutas que requieren auth
  if (to.meta.requiresAuth && !sesion) {
    console.log('probando...')
    return {
      name: 'login',
      params: { message: 'Debe autenticarse primero.', color: 'danger' },
    }
  }

  // Redirige login → home CON mensaje de éxito si autenticado
  if (to.name === 'login' && sesion) {
    return {
      name: 'home',
      query: {
        message: 'Usted ya está autenticado',
        color: 'success',
      },
    }
  }

  // Navegación normal permitida
})

export default router
