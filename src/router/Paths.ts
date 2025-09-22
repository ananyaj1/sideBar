export const paths = {
  home: { path: "/", getHref: () => "/" },
  app: {
    payment: {
      path: "payment/:profileID",
      getHref: (id: string) => `/payment/${id}`,
    },
  },
} as const;