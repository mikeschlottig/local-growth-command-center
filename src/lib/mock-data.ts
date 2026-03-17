export interface ContentItem {
  id: string;
  title: string;
  description: string;
  type: 'Article' | 'Video' | 'Social' | 'Podcast';
  status: 'Published' | 'Scheduled' | 'Draft';
  date: string;
}
export interface Competitor {
  name: string;
  score: number;
}
export interface KeywordMetric {
  term: string;
  rank: number;
  change: number;
}
export interface StoryboardItem {
  id: string;
  title: string;
  image: string;
  timestamp: string;
}
export const simulateApi = <T>(data: T, delay = 1000): Promise<T> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), delay);
  });
};
export const businessData = {
  name: "Apex Local Plumbing",
  address: "123 Pipe Lane, Seattle, WA 98101",
  phone: "(206) 555-0199",
  hook: "Emergency Plumbing Experts: We Fix What Others Can't, Guaranteed.",
  seo: {
    healthScore: 88,
    competitors: [
      { name: "Apex (You)", score: 88 },
      { name: "Rapid Rooter", score: 72 },
      { name: "City Wide Drains", score: 65 },
      { name: "Joe's Pipes", score: 42 },
    ],
    keywords: [
      { term: "Emergency Plumber Seattle", rank: 1, change: 0 },
      { term: "Drain Cleaning Capitol Hill", rank: 2, change: 1 },
      { term: "Water Heater Repair", rank: 4, change: -1 },
      { term: "Hydro Jetting Services", rank: 3, change: 2 },
      { term: "Pipe Burst Protection", rank: 5, change: 0 },
    ] as KeywordMetric[],
  },
  geoAuthority: {
    neighborhoods: ["Capitol Hill", "Ballard", "Fremont", "Queen Anne", "South Lake Union"],
    landmarks: ["Space Needle", "Pike Place Market", "Gas Works Park", "Chinatown-International District"],
    semanticTerms: ["Drain Cleaning", "Water Heater Repair", "Hydro Jetting", "Emergency Plumber Seattle"],
  },
  contentRoadmap: {
    month1: [
      { id: '1', title: "Preventing Winter Pipe Bursts", description: "A guide for Seattle homeowners to protect their plumbing in freezing temps.", type: 'Article', status: 'Published', date: 'Oct 12' },
      { id: '2', title: "How to Reset Your Disposal", description: "Quick 30-second tip for common kitchen jams.", type: 'Video', status: 'Published', date: 'Oct 20' },
    ] as ContentItem[],
    month2: [
      { id: '3', title: "The Truth About Chemical Drain Cleaners", description: "Why you should avoid them and what to use instead.", type: 'Article', status: 'Scheduled', date: 'Nov 05' },
      { id: '4', title: "Landmark Spotlight: Pike Place", description: "Supporting our local vendors with free inspections.", type: 'Social', status: 'Scheduled', date: 'Nov 18' },
    ] as ContentItem[],
    month3: [
      { id: '5', title: "New Tech: Tankless Water Heaters", description: "Comparing efficiency vs traditional tanks.", type: 'Podcast', status: 'Draft', date: 'Dec 02' },
      { id: '6', title: "Holiday Season Maintenance", description: "Don't let a clogged sink ruin your Thanksgiving.", type: 'Video', status: 'Draft', date: 'Dec 15' },
    ] as ContentItem[],
  },
  media: {
    promoVideo: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1000",
    podcastUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    assets: [
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1517644493876-7864565e3bf9?auto=format&fit=crop&q=80&w=400",
    ],
    storyboards: [
      { id: 'sb1', title: "The Emergency Call", image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=600", timestamp: "00:15" },
      { id: 'sb2', title: "Expert Assessment", image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600", timestamp: "01:30" },
      { id: 'sb3', title: "High-Tech Solutions", image: "https://images.unsplash.com/photo-1517644493876-7864565e3bf9?auto=format&fit=crop&q=80&w=600", timestamp: "02:45" },
      { id: 'sb4', title: "Satisfied Homeowner", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600", timestamp: "03:20" },
    ] as StoryboardItem[]
  }
};