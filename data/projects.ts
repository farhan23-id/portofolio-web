export type ProjectTechnology = {
  name: string;
  category: string;
  description?: string;
};

export type ProjectFeature = {
  title: string;
  description: string;
  details?: string[];
  image?: string;
};

export type ProjectSection = {
  title: string;
  content: string;
  image?: string;
};

export type ProjectChallenge = {
  problem: string;
  solution: string;
};

export type ProjectOverview = {
  background?: string;
  problem?: string;
  solution?: string;
  objectives?: string[];
};

export type ProjectArchitecture = {
  description?: string;
  image?: string;
  components?: string[];
};

export type ProjectDevelopment = {
  workflow?: ProjectSection[];
  challenges?: ProjectChallenge[];
  learnings?: string[];
};

export type Project = {
  // Existing properties - DO NOT REMOVE
  slug: string;
  title: string;
  category: string;
  role: string;
  stack: string;
  year: string;
  team: string;
  image: string;

  href?: boolean;
  summary?: string;
  links?: {
    live?: string;
    repo?: string;
  };
  highlights?: string[];
  gallery?: {
    src: string;
    alt: string;
  }[];

  // Additional properties for project detail page
  overview?: ProjectOverview;
  technologies?: ProjectTechnology[];
  architecture?: ProjectArchitecture;
  features?: ProjectFeature[];
  development?: ProjectDevelopment;
};

export const PROJECTS: Project[] = [
  {
    slug: 'ruang-store',
    category: 'E-commerce',
    title: 'RUANG Store',
    year: '2026',
    role: 'Fullstack Developer',
    stack: 'Next.js · Express · Prisma · PostgreSQL',
    team: 'Solo',
    image: '/images/projects/ruang-store/cover.webp',
    href: true,

    summary:
      'A full-stack e-commerce app with a customer storefront and an admin dashboard for managing products, stock, and orders.',

    links: {
      live: 'https://example.com',
      repo: 'https://github.com/username/ruang-store',
    },

    highlights: [
      'Midtrans payment flow, tested in sandbox',
      'Hybrid cart for guests and signed-in users',
      'Admin dashboard for products, categories, and orders',
    ],

    gallery: [
      { src: '/images/projects/ruang-store/1.webp', alt: 'Product page' },
      { src: '/images/projects/ruang-store/2.webp', alt: 'Admin dashboard' },
    ],

    overview: {
      background:
        'RUANG Store is built around two sides: a storefront where customers browse and buy, and an admin dashboard where the owner manages everything behind it. I built it end to end as a portfolio project.',
      problem:
        'Running an online store means handling catalog, stock, orders, and payments at the same time. Without one connected system, these drift apart and end up tracked by hand.',
      solution:
        'The storefront and the dashboard share a single backend and database, so what an admin changes is what customers see. Checkout creates the order and hands payment off to Midtrans.',
      objectives: [
        'A storefront that is simple to browse and check out from.',
        'A cart that works for both guests and signed-in users.',
        'A working payment flow using the Midtrans sandbox.',
        'A dashboard for products, categories, stock, and orders.',
      ],
    },

    technologies: [
      {
        name: 'Next.js',
        category: 'Frontend',
        description:
          'Storefront and admin dashboard, with routing and rendering chosen per page.',
      },
      {
        name: 'Tailwind CSS',
        category: 'Styling',
        description: 'Utility-first styling for a responsive interface.',
      },
      {
        name: 'Express.js',
        category: 'Backend',
        description: 'REST API for authentication, products, cart, and orders.',
      },
      {
        name: 'Prisma',
        category: 'ORM',
        description: 'Typed access to the database from the backend.',
      },
      {
        name: 'PostgreSQL',
        category: 'Database',
        description: 'Stores users, products, categories, stock, and orders.',
      },
      {
        name: 'Midtrans',
        category: 'Payment',
        description: 'Handles payments, tested in sandbox mode.',
      },
    ],

    architecture: {
      description:
        'Frontend and backend are separate. Next.js renders the customer and admin interfaces, Express exposes a REST API, and Prisma connects the API to PostgreSQL.',
      components: [
        'Storefront: catalog, product detail, cart, and checkout.',
        'Admin dashboard: products, categories, stock, and orders.',
        'REST API: request handling and business logic.',
        'Database layer: Prisma on top of PostgreSQL.',
        'Payment integration: checkout connected to the Midtrans sandbox.',
      ],
    },

    features: [
      {
        title: 'Product catalog',
        description:
          'Customers can browse products and see the details they need before buying.',
        details: [
          'Product list and detail pages',
          'Products grouped by category',
          'Availability shown per product',
        ],
        image: '/images/projects/ruang-store/1.webp',
      },
      {
        title: 'Shopping cart',
        description:
          'A cart that works the same way whether or not the customer is signed in.',
        details: ['Add, update, and remove items', 'Guest and signed-in carts'],
      },
      {
        title: 'Checkout & payment',
        description:
          'Checkout turns the cart into an order and sends the customer to pay.',
        details: [
          'Order created on the backend',
          'Transaction built from the purchased items',
          'Midtrans sandbox integration',
        ],
      },
      {
        title: 'Admin dashboard',
        description:
          'One place for the store owner to run day-to-day operations.',
        details: [
          'Manage products and categories',
          'Update stock',
          'Handle customer orders',
        ],
        image: '/images/projects/ruang-store/2.webp',
      },
    ],

    development: {
      workflow: [
        {
          title: 'Frontend',
          content:
            'Built with Next.js and Tailwind CSS. Storefront and dashboard pages share reusable components so the interface stays consistent.',
        },
        {
          title: 'Backend',
          content:
            'An Express REST API with endpoints for products, categories, cart, and orders.',
        },
        {
          title: 'Database design',
          content:
            'PostgreSQL with Prisma. The schema models the relations between users, products, categories, and orders.',
        },
        {
          title: 'Payment integration',
          content:
            'Midtrans in sandbox mode, so the full payment flow can be tested without real transactions.',
        },
      ],

      challenges: [
        {
          problem:
            'The cart had to work for guests and signed-in users, which store their data in different places.',
          solution:
            'A hybrid cart, so a customer can keep shopping before and after signing in.',
        },
        {
          problem:
            'Checkout spans several dependent steps, from cart to order to payment.',
          solution:
            'Each step lives behind its own backend endpoint, with Midtrans sandbox used to test the payment step.',
        },
        {
          problem:
            'Product and order data had to stay consistent between the storefront and the dashboard.',
          solution:
            'The backend and database are the single source of truth for both sides.',
        },
      ],

      learnings: [
        'How an e-commerce flow fits together, from catalog to checkout.',
        'Keeping frontend and backend separate and connected through a REST API.',
        'Modeling relations between users, products, categories, and orders.',
        'Designing a cart that survives the guest-to-login transition.',
        'Integrating a payment gateway and testing it safely in sandbox.',
      ],
    },
  },

  // Keep other projects unchanged
  {
    slug: 'project-two',
    title: 'Project Two',
    category: 'Fullstack',
    role: 'Fullstack Developer',
    stack: 'Next.js · Prisma',
    year: '2026',
    team: 'Solo',
    image: '/images/projects/project-two.jpg',
    href: false,
  },
  {
    slug: 'project-three',
    title: 'Project Three',
    category: 'Web App',
    role: 'Frontend Developer',
    stack: 'React',
    year: '2025',
    team: 'Team',
    image: '/images/projects/project-three.jpg',
    href: false,
  },
  {
    slug: 'project-four',
    title: 'Project Four',
    category: 'Backend',
    role: 'Backend Developer',
    stack: 'Express · PostgreSQL',
    year: '2025',
    team: 'Solo',
    image: '/images/projects/project-four.jpg',
    href: false,
  },
];

// hanya project yang sudah punya halaman detail
export const PUBLISHED = PROJECTS.filter((p) => p.href);
