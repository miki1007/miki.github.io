export type Project = {
  title: string;
  description: string;
  image: string;
  links: {
    live: string;
    github: string;
    npm: string;
  };
};

export const projects: Project[] = [
  {
    title: "Space Science Maintenance Ticketing System (Ethiopia)",
    description:
      "A maintenance ticketing platform for Space Science & Geospatial operations: create tickets, assign technicians, track status in real time, and store resolution notes for accountability.",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80",
    links: {
      live: "https://example.com/space-science-ticketing",
      github: "https://github.com/example/space-science-ticketing",
      npm: "https://www.npmjs.com/package/space-science-ticketing"
    }
  },
  {
    title: "SpotLocal - Local Business Directory App (Final Project)",
    description:
      "A directory app for discovering nearby businesses with categories, search/filter, business profiles, and user reviews, built to help local services become more visible and reachable.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    links: {
      live: "https://example.com/spotlocal",
      github: "https://github.com/example/spotlocal",
      npm: "https://www.npmjs.com/package/spotlocal"
    }
  },
  {
    title: "Mini Distributed Telecom System",
    description:
      "A small distributed telecom simulation that demonstrates node-to-node messaging, service registration, fault handling, and basic load distribution across components.",
    image:
      "https://images.unsplash.com/photo-1551808525-51a94da548ce?auto=format&fit=crop&w=1200&q=80",
    links: {
      live: "https://example.com/mini-distributed-telecom",
      github: "https://github.com/example/mini-distributed-telecom",
      npm: "https://www.npmjs.com/package/mini-distributed-telecom"
    }
  }
];
