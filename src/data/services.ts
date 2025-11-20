export type Service = {
  id: number;
  title: string;
  description: string;
  image: string;
  benefits: string[];
  category: string;
};

export const services: Service[] = [
  {
    id: 1,
    title: "Potato Farming Optimization",
    description: "Leverage AI-driven soil analysis and predictive analytics to maximize potato yields. Our system monitors moisture levels, detects diseases early via image recognition, and recommends precise irrigation and fertilizer schedules for up to 30% higher productivity.",
    image: "https://picsum.photos/400/300?random=1&blur=1",
    benefits: ["Disease Detection", "Yield Prediction", "Resource Optimization"],
    category: "Root Crops"
  },
  {
    id: 2,
    title: "Paddy (Rice) Cultivation Enhancement",
    description: "AI-powered monitoring for paddy fields, including water management, pest detection, and growth tracking. Integrate drone imagery and satellite data to optimize planting cycles and reduce water usage by 25%, ensuring sustainable rice production.",
    image: "https://picsum.photos/400/300?random=2&blur=1",
    benefits: ["Pest Control", "Water Efficiency", "Harvest Timing"],
    category: "Cereal Crops"
  },
  {
    id: 3,
    title: "Maize Farming Intelligence",
    description: "Advanced AI algorithms for maize cultivation, forecasting weather impacts, nutrient deficiencies, and harvest readiness. Our platform provides real-time alerts and automated recommendations, boosting maize output while minimizing environmental impact.",
    image: "https://picsum.photos/400/300?random=3&blur=1",
    benefits: ["Nutrient Management", "Weather Forecasting", "Sustainability Metrics"],
    category: "Cereal Crops"
  },
  {
    id: 4,
    title: "Multi-Crop AI Solutions",
    description: "Customizable AI tools for diverse crops like wheat, soybeans, and vegetables. From automated farm mapping to supply chain integration, our technology adapts to your needs for comprehensive farm management and data-driven decisions.",
    image: "https://picsum.photos/400/300?random=4&blur=1",
    benefits: ["Crop Diversification", "Data Analytics", "Scalable Integration"],
    category: "General Agriculture"
  },
  {
    id: 5,
    title: "Soil Health Monitoring",
    description: "AI sensors and analytics to assess soil quality across all crops. Track pH levels, organic matter, and erosion risks in real-time, providing actionable insights to restore and maintain fertile land for long-term farming success.",
    image: "https://picsum.photos/400/300?random=5&blur=1",
    benefits: ["Soil Testing", "Restoration Plans", "Long-term Tracking"],
    category: "Soil Management"
  },
  {
    id: 6,
    title: "Pest and Disease Prevention",
    description: "Proactive AI surveillance using computer vision to identify threats early. For potatoes, paddy, maize, and beyond, our system deploys targeted interventions, reducing crop losses by up to 40% without excessive chemical use.",
    image: "https://picsum.photos/400/300?random=6&blur=1",
    benefits: ["Early Warnings", "Eco-Friendly Controls", "Crop Protection"],
    category: "Plant Health"
  }
];