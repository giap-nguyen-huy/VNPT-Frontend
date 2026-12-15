export const queryKeys = {
  home: ["public", "home"],
  departments: ["public", "departments"],
  categories: ["public", "categories"],
  posts: (filters) => ["public", "posts", filters],
  post: (slug) => ["public", "post", slug],
  appointmentLookup: (credentials) => ["public", "appointment-lookup", credentials],
  adminMe: ["admin", "me"],
  adminBanners: ["admin", "banners"],
  adminPosts: ["admin", "posts"],
  adminCategories: ["admin", "categories"],
  adminDepartments: ["admin", "departments"],
  adminAppointments: (filters) => ["admin", "appointments", filters],
};
