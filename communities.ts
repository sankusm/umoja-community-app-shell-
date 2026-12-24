export interface Community {
  id: string;
  name: string;
  category: string;
  description: string;
  location: string;
  members: number;
  initials: string;
}

export const communities: Community[] = [
  {
    id: "young-leaders",
    name: "Young Leaders Network",
    category: "Leadership",
    description: "A space for emerging leaders to share ideas, build confidence, and support positive change.",
    location: "Garissa County",
    members: 128,
    initials: "YL"
  },
  {
    id: "teachers-circle",
    name: "Teachers Circle",
    category: "Education",
    description: "Educators sharing classroom resources, practical ideas, and peer learning opportunities.",
    location: "Dadaab",
    members: 86,
    initials: "TC"
  },
  {
    id: "digital-skills",
    name: "Digital Skills Community",
    category: "Technology",
    description: "Learn digital skills together, collaborate on projects, and help each other solve problems.",
    location: "Online",
    members: 214,
    initials: "DS"
  },
  {
    id: "green-futures",
    name: "Green Futures",
    category: "Environment",
    description: "Community members working together on environmental awareness and local sustainability.",
    location: "North Eastern Kenya",
    members: 63,
    initials: "GF"
  }
];

export function getCommunityById(id: string): Community | undefined {
  return communities.find((community) => community.id === id);
}
