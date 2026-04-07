const express = require("express");
const { createServer: createViteServer } = require("vite");
const path = require("path");

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mount API routes
  app.use('/api', require('./routes/auth.cjs'));
  app.use('/api', require('./routes/properties.cjs'));
  app.use('/api', require('./routes/articles.cjs'));
  app.use('/api', require('./routes/cart.cjs'));
  app.use('/api', require('./routes/wishlist.cjs'));
  app.use('/api', require('./routes/contact.cjs'));
  const properties = [
    {
      id: 1,
      title: "Luxury Villa in District 2",
      price: "$1,200,000",
      location: "Thao Dien, District 2, HCMC",
      image: "https://picsum.photos/seed/villa1/800/600",
      beds: 4,
      baths: 3,
      area: "350m²",
      sqft: 3767,
      type: "Villa",
      status: "Buy",
      tag: "Featured",
      category: "buy",
    },
    {
      id: 7,
      title: "Diamond Island Penthouse",
      price: "$3,500,000",
      location: "District 2, HCMC",
      image: "https://picsum.photos/seed/diamond/800/600",
      beds: 5,
      baths: 5,
      area: "450m²",
      sqft: 4843,
      type: "Apartment",
      status: "Buy",
      tag: "Featured",
      category: "buy",
    },
    {
      id: 8,
      title: "Ocean Front Resort Villa",
      price: "$2,800,000",
      location: "Da Nang City",
      image: "https://picsum.photos/seed/ocean/800/600",
      beds: 4,
      baths: 4,
      area: "600m²",
      sqft: 6458,
      type: "Villa",
      status: "Buy",
      tag: "Featured",
      category: "buy",
    },
    {
      id: 9,
      title: "Vinhomes Central Park Sky Villa",
      price: "$1,800,000",
      location: "Binh Thanh, HCMC",
      image: "https://picsum.photos/seed/skyvilla/800/600",
      beds: 3,
      baths: 3,
      area: "220m²",
      sqft: 2368,
      type: "Apartment",
      status: "Buy",
      tag: "Featured",
      category: "buy",
    },
    {
      id: 10,
      title: "Grand Marina Saigon Residence",
      price: "$1,500,000",
      location: "District 1, HCMC",
      image: "https://picsum.photos/seed/marina/800/600",
      beds: 2,
      baths: 2,
      area: "110m²",
      sqft: 1184,
      type: "Apartment",
      status: "Buy",
      tag: "Featured",
      category: "buy",
    },
    {
      id: 11,
      title: "Metropole Thu Thiem Apartment",
      price: "$950,000",
      location: "Thu Thiem, District 2, HCMC",
      image: "https://picsum.photos/seed/metropole/800/600",
      beds: 2,
      baths: 2,
      area: "95m²",
      sqft: 1022,
      type: "Apartment",
      status: "Buy",
      tag: "Featured",
      category: "buy",
    },
    {
      id: 2,
      title: "Modern Apartment near Landmark 81",
      price: "$450,000",
      location: "Binh Thanh District, HCMC",
      image: "https://picsum.photos/seed/apt1/800/600",
      beds: 2,
      baths: 2,
      area: "85m²",
      sqft: 915,
      type: "Apartment",
      status: "Buy",
      tag: "New",
      category: "buy",
    },
    {
      id: 3,
      title: "Riverside Penthouse",
      price: "$2,500,000",
      location: "District 7, HCMC",
      image: "https://picsum.photos/seed/penthouse/800/600",
      beds: 5,
      baths: 4,
      area: "500m²",
      sqft: 5382,
      type: "Apartment",
      status: "Buy",
      tag: "Luxury",
      category: "buy",
    },
    {
      id: 4,
      title: "Cozy Studio in District 1",
      price: "$1,200/month",
      location: "Da Kao, District 1, HCMC",
      image: "https://picsum.photos/seed/studio/800/600",
      beds: 1,
      baths: 1,
      area: "45m²",
      sqft: 484,
      type: "Apartment",
      status: "Rent",
      tag: "Hot",
      category: "rent",
    },
    {
      id: 5,
      title: "Office Space in Bitexco Tower",
      price: "$5,000/month",
      location: "District 1, HCMC",
      image: "https://picsum.photos/seed/office/800/600",
      beds: 0,
      baths: 2,
      area: "120m²",
      sqft: 1291,
      type: "Office",
      status: "Rent",
      tag: "Premium",
      category: "rent",
    },
    {
      id: 6,
      title: "Industrial Land in Binh Duong",
      price: "$5,000,000",
      location: "Ben Cat, Binh Duong",
      image: "https://picsum.photos/seed/land/800/600",
      beds: 0,
      baths: 0,
      area: "10,000m²",
      sqft: 107639,
      type: "Land",
      status: "Invest",
      tag: "Opportunity",
      category: "invest",
    },
    {
      id: 12,
      title: "Shophouse in Sala City",
      price: "$2,200,000",
      location: "District 2, HCMC",
      image: "https://picsum.photos/seed/shophouse/800/600",
      beds: 0,
      baths: 2,
      area: "150m²",
      sqft: 1614,
      type: "Office",
      status: "Buy",
      tag: "Hot",
      category: "buy",
    },
    {
      id: 13,
      title: "Luxury Apartment in District 4",
      price: "$350,000",
      location: "District 4, HCMC",
      image: "https://picsum.photos/seed/apt2/800/600",
      beds: 2,
      baths: 2,
      area: "75m²",
      sqft: 807,
      type: "Apartment",
      status: "Buy",
      tag: "New",
      category: "buy",
    },
    {
      id: 14,
      title: "Beachfront Villa in Nha Trang",
      price: "$1,900,000",
      location: "Nha Trang, Khanh Hoa",
      image: "https://picsum.photos/seed/nhatrang/800/600",
      beds: 3,
      baths: 3,
      area: "400m²",
      sqft: 4305,
      type: "Villa",
      status: "Buy",
      tag: "Luxury",
      category: "buy",
    },
    {
      id: 15,
      title: "Serviced Apartment in District 3",
      price: "$2,500/month",
      location: "Vo Van Tan, District 3, HCMC",
      image: "https://picsum.photos/seed/serviced/800/600",
      beds: 2,
      baths: 2,
      area: "90m²",
      sqft: 968,
      type: "Apartment",
      status: "Rent",
      tag: "New",
      category: "rent",
    },
    {
      id: 16,
      title: "Retail Space in District 1",
      price: "$8,000/month",
      location: "Le Loi, District 1, HCMC",
      image: "https://picsum.photos/seed/retail/800/600",
      beds: 0,
      baths: 1,
      area: "150m²",
      sqft: 1614,
      type: "Office",
      status: "Rent",
      tag: "Prime",
      category: "rent",
    },
    {
      id: 17,
      title: "Penthouse for Rent in District 7",
      price: "$4,500/month",
      location: "Phu My Hung, District 7, HCMC",
      image: "https://picsum.photos/seed/rentpent/800/600",
      beds: 4,
      baths: 3,
      area: "280m²",
      sqft: 3013,
      type: "Apartment",
      status: "Rent",
      tag: "Luxury",
      category: "rent",
    },
    {
      id: 18,
      title: "Commercial Building in District 1",
      price: "$15,000,000",
      location: "Nguyen Hue, District 1, HCMC",
      image: "https://picsum.photos/seed/building/800/600",
      beds: 0,
      baths: 10,
      area: "2,500m²",
      sqft: 26909,
      type: "Office",
      status: "Invest",
      tag: "High Yield",
      category: "invest",
    },
    {
      id: 19,
      title: "Resort Project in Phu Quoc",
      price: "$25,000,000",
      location: "Bai Truong, Phu Quoc",
      image: "https://picsum.photos/seed/resort/800/600",
      beds: 50,
      baths: 50,
      area: "20,000m²",
      sqft: 215278,
      type: "Land",
      status: "Invest",
      tag: "Strategic",
      category: "invest",
    },
    {
      id: 20,
      title: "Development Land in Long An",
      price: "$8,000,000",
      location: "Duc Hoa, Long An",
      image: "https://picsum.photos/seed/longan/800/600",
      beds: 0,
      baths: 0,
      area: "50,000m²",
      sqft: 538195,
      type: "Land",
      status: "Invest",
      tag: "Growth",
      category: "invest",
    },
    {
      id: 21,
      title: "Grand Penthouse District 1",
      price: "$5,200,000",
      location: "Nguyen Hue, District 1, HCMC",
      image: "https://picsum.photos/seed/penthouse2/800/600",
      beds: 4,
      baths: 4,
      area: "380m²",
      sqft: 4090,
      type: "Apartment",
      status: "Buy",
      tag: "Featured",
      category: "buy",
    },
    {
      id: 22,
      title: "Pine Hill Villa Da Lat",
      price: "$1,100,000",
      location: "Ward 10, Da Lat City",
      image: "https://picsum.photos/seed/dalat/800/600",
      beds: 5,
      baths: 4,
      area: "500m²",
      sqft: 5382,
      type: "Villa",
      status: "Buy",
      tag: "New",
      category: "buy",
    },
    {
      id: 23,
      title: "Luxury Shophouse District 9",
      price: "$850,000",
      location: "Vinhomes Grand Park, District 9, HCMC",
      image: "https://picsum.photos/seed/shop9/800/600",
      beds: 0,
      baths: 2,
      area: "120m²",
      sqft: 1291,
      type: "Office",
      status: "Buy",
      tag: "Hot",
      category: "buy",
    },
    {
      id: 24,
      title: "Riverside Land Dong Nai",
      price: "$3,200,000",
      location: "Long Thanh, Dong Nai",
      image: "https://picsum.photos/seed/dongnai/800/600",
      beds: 0,
      baths: 0,
      area: "2,000m²",
      sqft: 21527,
      type: "Land",
      status: "Invest",
      tag: "Opportunity",
      category: "invest",
    },
    {
      id: 25,
      title: "Modern Studio Binh Thanh",
      price: "$800/month",
      location: "Phan Xich Long, Binh Thanh, HCMC",
      image: "https://picsum.photos/seed/studio2/800/600",
      beds: 1,
      baths: 1,
      area: "40m²",
      sqft: 430,
      type: "Apartment",
      status: "Rent",
      tag: "New",
      category: "rent",
    },
    {
      id: 26,
      title: "Boutique Office District 3",
      price: "$3,500/month",
      location: "Tu Xuong, District 3, HCMC",
      image: "https://picsum.photos/seed/office3/800/600",
      beds: 0,
      baths: 2,
      area: "100m²",
      sqft: 1076,
      type: "Office",
      status: "Rent",
      tag: "Premium",
      category: "rent",
    },
    {
      id: 27,
      title: "Hillside Villa Vung Tau",
      price: "$1,400,000",
      location: "Bai Truoc, Vung Tau City",
      image: "https://picsum.photos/seed/vungtau/800/600",
      beds: 4,
      baths: 4,
      area: "450m²",
      sqft: 4843,
      type: "Villa",
      status: "Buy",
      tag: "Featured",
      category: "buy",
    },
    {
      id: 28,
      title: "Ha Do Centrosa Apartment",
      price: "$420,000",
      location: "District 10, HCMC",
      image: "https://picsum.photos/seed/hado/800/600",
      beds: 2,
      baths: 2,
      area: "86m²",
      sqft: 925,
      type: "Apartment",
      status: "Buy",
      tag: "New",
      category: "buy",
    },
    {
      id: 29,
      title: "Strategic Land Long Thanh",
      price: "$12,000,000",
      location: "Near Airport, Long Thanh, Dong Nai",
      image: "https://picsum.photos/seed/airport/800/600",
      beds: 0,
      baths: 0,
      area: "15,000m²",
      sqft: 161458,
      type: "Land",
      status: "Invest",
      tag: "Strategic",
      category: "invest",
    },
    {
      id: 30,
      title: "Shophouse Thu Thiem Zeit",
      price: "$3,100,000",
      location: "Thu Thiem, District 2, HCMC",
      image: "https://picsum.photos/seed/zeit/800/600",
      beds: 0,
      baths: 3,
      area: "200m²",
      sqft: 2152,
      type: "Office",
      status: "Buy",
      tag: "Hot",
      category: "buy",
    },
  ];

  const articles = [
    {
      id: 1,
      title: "Vietnam Real Estate Market Outlook 2026",
      excerpt:
        "Experts predict a significant surge in the industrial and residential sectors as foreign investment continues to flow...",
      content:
        "The Vietnam real estate market is entering a promising new growth cycle in 2026. With macroeconomic stability and supportive government policies, investors are expressing great optimism.\n\nThe industrial real estate segment continues to be a bright spot thanks to the wave of global supply chain shifts. Industrial zones in Binh Duong, Dong Nai, and Bac Ninh are recording record occupancy rates, driving up demand for housing for experts and workers.\n\nFor the residential segment, the centrifugal trend continues. Homebuyers increasingly prioritize projects with green spaces, synchronized utilities, and convenient transportation connections in satellite areas of HCMC and Hanoi. Selling prices are expected to rise slightly by 5-10% due to material costs and limited land funds.",
      date: "March 01, 2026",
      author: "Editorial Board",
      image: "https://picsum.photos/seed/market/800/600",
      category: "Market Trends",
      readTime: "5 mins",
    },
    {
      id: 2,
      title: "New Infrastructure Projects in Thu Duc City",
      excerpt:
        "The completion of Metro Line 1 and ring roads is expected to boost property values in the eastern districts...",
      content:
        "Thu Duc City is changing its appearance every day thanks to a series of key infrastructure projects. Metro Line 1 (Ben Thanh - Suoi Tien) is preparing for commercial operation, the biggest boost for the East area market.\n\nIn addition, the Ring Road 3 project is being accelerated, helping to connect Thu Duc with neighboring provinces like Dong Nai and Binh Duong quickly. This not only reduces traffic pressure but also opens up development opportunities for urban areas along the route.\n\nExperts say property prices in wards like Truong Tho, Linh Trung, and Thanh My Loi have increased significantly in the past 2 years and still have room for growth when the infrastructure is synchronized by the end of 2026.",
      date: "February 28, 2026",
      author: "Marketing Team",
      image: "https://picsum.photos/seed/infrastructure/800/600",
      category: "Infrastructure",
      readTime: "4 mins",
    },
    {
      id: 3,
      title: "Sustainable Living: The Rise of Green Buildings",
      excerpt:
        "More developers are adopting LEED certification and eco-friendly designs to meet the growing demand for green spaces...",
      content:
        '"Green living" is no longer a passing trend but has become the new standard in the real estate industry. Modern homebuyers are not just looking for a place to live, but a healthy and sustainable living environment.\n\nProjects achieving green certifications like LEED or EDGE are attracting great interest. These buildings use environmentally friendly materials, energy-saving systems, and optimize natural light, helping to reduce operating costs for residents.\n\nIn Vietnam, large corporations are leading this trend by integrating large internal parks, tap water filtration systems, and smart home solutions to improve the quality of life for customers.',
      date: "February 25, 2026",
      author: "Architecture Dept",
      image: "https://picsum.photos/seed/green/800/600",
      category: "Lifestyle",
      readTime: "6 mins",
    },
    {
      id: 4,
      title: "Experience in Investing in High-Profit Rental Apartments",
      excerpt:
        "How to optimize profits from renting apartments in today's competitive market context...",
      content:
        "Investing in rental apartments remains a safe and stable profit-generating channel. However, to achieve a return of 6-8%/year, investors need a clear strategy.\n\nLocation is the prerequisite factor. Apartments near industrial zones, universities, or office buildings always have high rental demand. In addition, investing in smart furniture and professional management services will help increase rental value and retain customers long-term.\n\nAn important note is balancing financial leverage. Investors should not borrow more than 50% of the property value to ensure monthly cash flow is enough to cover interest and arising maintenance costs.",
      date: "February 20, 2026",
      author: "RE Expert",
      image: "https://picsum.photos/seed/rent/800/600",
      category: "Investment",
      readTime: "7 mins",
    },
    {
      id: 5,
      title: "Benefits of Owning Riverside Real Estate",
      excerpt:
        "Not only bringing fresh air, riverside real estate also has superior added value over time...",
      content:
        'Riverside real estate is always likened to the "diamond" of the market due to its scarcity and good feng shui. According to Oriental concepts, water symbolizes fortune, bringing prosperity to the owner.\n\nScientifically, the space near the water helps regulate temperature, reduce dust, and bring a sense of relaxation and stress reduction. This is why projects along the Saigon River or Dong Nai River always have selling prices 20-30% higher than neighboring areas.\n\nBesides living value, this is also an extremely high-liquidity asset. In the future, when riverside land funds increasingly run out, the value of these properties will surely increase strongly.',
      date: "February 15, 2026",
      author: "Admin",
      image: "https://picsum.photos/seed/river/800/600",
      category: "Analysis",
      readTime: "5 mins",
    },
    {
      id: 6,
      title: "Legal Procedures to Know When Buying a Home for the First Time",
      excerpt:
        "Avoid unnecessary risks by mastering the necessary legal processes and documents...",
      content:
        "Buying a home is one of the most important decisions in life, so mastering the legal aspects is extremely important to protect personal interests. First, buyers need to carefully check the Certificate of Land Use Rights (Red Book/Pink Book).\n\nNext, verify planning information at local authorities to ensure the house is not in an area for clearance or dispute. For future housing, buyers need to request the developer to provide a construction permit and a document eligible for sale.\n\nFinally, the process of notarizing the sales contract and paying personal income tax and registration fees must be carried out in the correct order for the transfer of ownership to take place smoothly and legally.",
      date: "February 10, 2026",
      author: "Legal Dept",
      image: "https://picsum.photos/seed/legal/800/600",
      category: "Knowledge",
      readTime: "8 mins",
    },
    {
      id: 7,
      title: "Apartment Interior Design Trends in 2026",
      excerpt:
        "The combination of smart technology and natural materials is shaping modern lifestyles...",
      content:
        '2026 marks the rise of the "Biophilic" design style - bringing nature into the living space thoroughly. Not just stopping at placing a few plants, architects are integrating vertical garden systems, aquatic fish tanks, and maximizing natural light through large glass panels.\n\nSmart Home technology is also becoming more sophisticated. Devices are no longer obvious but are cleverly hidden behind wooden panels or natural stone. Voice control systems and AI have the ability to automatically adjust lighting and temperature according to the biological rhythm of the owner.\n\nRegarding colors, warm earth tones like clay brown, moss green, and mustard yellow are replacing the cold gray tones of previous years, bringing a sense of peace and closeness to the home.',
      date: "February 05, 2026",
      author: "Arch. Minh Anh",
      image: "https://picsum.photos/seed/interior/800/600",
      category: "Design",
      readTime: "5 mins",
    },
    {
      id: 8,
      title: "Why Should You Invest in Resort Real Estate?",
      excerpt:
        "With the strong recovery of the tourism industry, the resort segment is becoming an attractive investment channel...",
      content:
        "After a quiet period, resort real estate is returning strongly thanks to the boom in domestic and international tourism. Areas like Phu Quoc, Nha Trang, and Quy Nhon are witnessing a new wave of investment in condotel and beach villa projects.\n\nThe biggest advantage of this segment is the ability to exploit passive cash flow from rentals. Many developers commit to profits of 8-10%/year, accompanied by free nights for the owner. This is an ideal choice for investors who want to combine investment and vacation.\n\nHowever, investors need to note choosing projects with transparent legality and operated by reputable international units to ensure occupancy rates and service quality are always at the highest level.",
      date: "February 01, 2026",
      author: "RE Expert",
      image: "https://picsum.photos/seed/resort-news/800/600",
      category: "Investment",
      readTime: "7 mins",
    },
    {
      id: 9,
      title: "How to Check Feng Shui When Buying a House",
      excerpt:
        "Mastering the basic principles of feng shui will help you choose a house that brings fortune and peace...",
      content:
        'Feng shui is not superstition but a science of living environment. When choosing to buy a house, the first factor to care about is "Near the market, near the river, near the road". A house with a clear front space (minh duong) will receive a lot of vitality.\n\nThe direction of the house is also extremely important, you should choose a direction that matches the destiny of the owner (East or West). In addition, it is necessary to avoid heavy feng shui errors like "road stabbing" (the road stabbing straight into the house), "temple corners" or houses located opposite spiritual works or hospitals.\n\nInside the house, the circulation of air and light is the key. A dark, damp house will accumulate negative energy, not good for health and fortune. Prioritize houses with a square layout, avoid missing corners or strange shapes.',
      date: "January 25, 2026",
      author: "Feng Shui Master",
      image: "https://picsum.photos/seed/fengshui/800/600",
      category: "Knowledge",
      readTime: "6 mins",
    },
    {
      id: 10,
      title: "Digital Transformation in Vietnam Real Estate",
      excerpt:
        "PropTech is revolutionizing how we buy, sell, and manage properties in the digital age...",
      content:
        "The digital transformation in real estate is no longer a future concept but a present reality in Vietnam. PropTech startups are introducing innovative solutions ranging from VR/AR property tours to blockchain-based transactions.\n\nThese technologies are significantly reducing the time and cost associated with property deals while increasing transparency. For instance, virtual tours allow potential buyers to explore properties from anywhere in the world, which is particularly beneficial for overseas investors.\n\nAs the market matures, we expect to see more integration of AI in property management and valuation, further professionalizing the industry.",
      date: "January 20, 2026",
      author: "Tech Analyst",
      image: "https://picsum.photos/seed/digital/800/600",
      category: "Technology",
      readTime: "6 mins",
    },
    {
      id: 11,
      title: "Top 5 Areas to Invest in HCMC for 2026",
      excerpt:
        "Discover the districts with the highest potential for capital appreciation and rental yield...",
      content:
        'Investing in HCMC requires a keen eye for urban planning and infrastructure development. For 2026, we have identified five key areas that stand out.\n\n1. Thu Thiem (District 2): The "new CBD" continues to be a magnet for luxury investments.\n2. Thu Duc City: Benefiting from Metro Line 1 and high-tech park expansions.\n3. District 7: Stable growth and high rental demand from the expat community.\n4. Binh Chanh: A rising star in the West with massive land funds and improving connectivity.\n5. Nha Be: Poised for growth as the port city infrastructure matures.\n\nEach of these areas offers unique advantages depending on your investment horizon and risk appetite.',
      date: "January 15, 2026",
      author: "Investment Guru",
      image: "https://picsum.photos/seed/invest-hcmc/800/600",
      category: "Investment",
      readTime: "10 mins",
    },
    {
      id: 12,
      title: "How to Choose the Right Real Estate Agent",
      excerpt:
        "A professional agent can be the difference between a successful deal and a costly mistake...",
      content:
        "Navigating the complex real estate market in Vietnam is much easier with a professional by your side. But how do you choose the right one?\n\nFirst, look for local expertise. An agent who knows the specific district or neighborhood can provide insights that aren't available online. Second, check their track record and certifications. A reputable agent should be transparent about their previous deals.\n\nCommunication is also key. You need someone who listens to your needs and provides honest feedback, even if it's not what you want to hear. Finally, ensure they have a strong network of legal and financial professionals to support the transaction.",
      date: "January 10, 2026",
      author: "Client Success",
      image: "https://picsum.photos/seed/agent/800/600",
      category: "Knowledge",
      readTime: "5 mins",
    },
  ];

  // API Routes
  app.post("/api/login", (req, res) => {
    const { email, password } = req.body;
    // Mock login
    if (email && password) {
      res.json({
        success: true,
        token: "mock-jwt-token",
        user: {
          fullName: "Test User",
          email: email,
          avatar: "https://picsum.photos/seed/user/200",
          phone: "0123456789",
          role: "Buyer",
        },
      });
    } else {
      res.status(400).json({ message: "Email and password required" });
    }
  });

  app.post("/api/register", (req, res) => {
    const userData = req.body;
    res.json({
      success: true,
      token: "mock-jwt-token",
      user: {
        ...userData,
        avatar: "https://picsum.photos/seed/user/200",
      },
    });
  });

  app.get("/api/profile", (req, res) => {
    res.json({
      fullName: "Test User",
      email: "test@example.com",
      avatar: "https://picsum.photos/seed/user/200",
      phone: "0123456789",
      role: "Buyer",
    });
  });

  app.get("/api/properties", (req, res) => {
    const { category, search, type, featured } = req.query;
    let filtered = [...properties];

    if (featured === "true") {
      filtered = filtered.filter((p) => p.tag === "Featured");
    }
    if (category) {
      filtered = filtered.filter((p) => p.category === category);
    }
    if (search) {
      const q = String(search).toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q)
      );
    }
    if (type && type !== "All Types") {
      filtered = filtered.filter((p) => p.type === type);
    }

    const pageNum = parseInt(String(req.query.page)) || 1;
    const limitNum = parseInt(String(req.query.limit)) || 8;
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = pageNum * limitNum;
    const paginatedData = filtered.slice(startIndex, endIndex);

    res.json({
      data: paginatedData,
      total: filtered.length,
      page: pageNum,
    });
  });

  app.get("/api/properties/:id", (req, res) => {
    const prop = properties.find((p) => p.id === parseInt(req.params.id));
    if (prop) res.json(prop);
    else res.status(404).json({ message: "Property not found" });
  });

  app.get("/api/articles", (req, res) => {
    res.json({
      data: articles,
      total: articles.length,
    });
  });

  app.get("/api/articles/:id", (req, res) => {
    const article = articles.find((a) => a.id === parseInt(req.params.id));
    if (article) res.json(article);
    else res.status(404).json({ message: "Article not found" });
  });

  app.get("/api/wishlist", (req, res) => {
    res.json([]);
  });

  app.post("/api/wishlist/toggle", (req, res) => {
    res.json({ success: true });
  });

  app.get("/api/cart", (req, res) => {
    res.json([]);
  });

  app.post("/api/cart/add", (req, res) => {
    res.json({ success: true });
  });

  app.post("/api/cart/remove", (req, res) => {
    res.json({ success: true });
  });

  app.post("/api/cart/clear", (req, res) => {
    res.json({ success: true });
  });

  app.post("/api/cart/checkout", (req, res) => {
    res.json({ success: true, message: "Purchase successful" });
  });

  app.post("/api/contact", (req, res) => {
    res.json({ success: true, message: "Message sent" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
