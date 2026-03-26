import { 
  Leaf, 
  Milk, 
  Apple, 
  Carrot, 
  ShoppingBasket, 
  Zap, 
  Star, 
  TrendingUp, 
  Package, 
  Users, 
  LayoutDashboard,
  ShoppingCart,
  User,
  Search,
  ChevronRight,
  ChevronLeft,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
  Bell,
  ShieldCheck,
  Truck,
  RotateCcw,
  Info,
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  MessageSquare,
  Printer,
  Eye,
  AlertTriangle,
  CheckCircle2,
  Sun,
  Moon,
  CloudSun
} from 'lucide-react';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  unit: string;
  category: string;
  image: string;
  tag?: string;
  rating: number;
  reviews: number;
  description: string;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Heirloom Cherry Tomatoes',
    price: 120,
    originalPrice: 150,
    unit: '250g',
    category: 'Vegetables',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAhaAMoeQWXf9TQuHG-YSbxMAAua9C6Q3-JdX6QKHbWO8YlPLPrGWcoJxg8KdkB46BRy7h0hjhKfM73E8rohX6LNfCzKWzEatekeFst81Fk0FkviQPxQDK9lsnNHZjAX-1eSCycZ3DpOX90WnlXN6HuiCbO9S3LUblbZIeezbQcibRwkyTFAkoPWCC6ecu5FUcuea2VMN8g5kbOenQp-tjxu-Z_FPqA1Guwl1-mt_wq_UQuo0iZ7XSVppmWl1wtbR5ec4hBF6CG2E',
    tag: 'Organic',
    rating: 4.8,
    reviews: 124,
    description: 'Farm fresh heirloom cherry tomatoes, bursting with flavor and natural sweetness.'
  },
  {
    id: '2',
    name: 'Crispy Tuscan Kale',
    price: 85,
    unit: '1 Bunch',
    category: 'Vegetables',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWrApMiH4rOlVzkyBY5Fpm9v3orFvIF6FspcFJI2nhmmxUI0odonSLzIVsO5gNjkOBKYUBuseTunhh0g8HlgByrxEmFp8yaWt1hZEisRTb84t-0miOM7INA-3tj_EmwtlIyK3kgPL2EC2RrfGhv01BE3FaqkqDlhAMhYwr1RnDV82p7IX588nUgOQWCfneOcPKASR_rErycptYjYBfQrMai5VTSmn6ErWlV40YePUWZJYfzN9CFldBS4whemgoALMhF4DeaS4dzCc',
    tag: 'New',
    rating: 4.5,
    reviews: 89,
    description: 'Hydroponically grown Tuscan kale, perfect for salads or crispy kale chips.'
  },
  {
    id: '3',
    name: 'A2 Cow Milk',
    price: 95,
    unit: '1L',
    category: 'Dairy',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzY8Qzg7JgnsoQX4XZoAor1OWdtNUBGxZpsKaKlsZZCS23tp-f5oglY9zdismjfjBJYjPtYZAYVpmBcrO2NdTv6TtioT5KhsLZp3gWh4tFIPhetKJjiLFZ9-Z_UpxxkFrOfEMU8aI_4wr9WEPp2URM0KATBOr1bsCi6guOAYSEc5KzfXdxkY4Lip6efebyA0AmMMpGI40P4DqyMFvfR1uHeQ_7cJ44KF0_97UdeTG4svMFW9xGxZmH42jMkUWF9a6JCUWK20K5yEg',
    rating: 4.9,
    reviews: 210,
    description: 'Pure A2 cow milk from grass-fed cows, delivered in eco-friendly glass bottles.'
  },
  {
    id: '4',
    name: 'Avocado Mix Kit',
    price: 450,
    unit: '2 Pieces',
    category: 'Fruits',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvCmzqg6gAhSoL2P_YSuZu6K7yFxqPVXTuhvskiHiW0LwgliLrrOXOz2X1vN0-EKP82wgcjov41miZbisEPXGiYdc0nBhbHw9ggBB4IJvOAVHfZuInC_agVEVLUDU00WDRym7zzPber7dUo7L8dgPkggKtG_bbWkB8aGzEJ2X9jPo3jb2wajgunRMKHRJmwOI5F_blHas97xRGA_mF9qEcDlqGRmgLDJKawQRji7Y6Isgs98QStoCobEh1jzbDWHBIvz3wJs9mlNk',
    rating: 4.7,
    reviews: 56,
    description: 'Premium exotic avocados, perfectly ripened and ready for your morning toast.'
  },
  {
    id: '5',
    name: 'Baby Carrots',
    price: 60,
    unit: '500g',
    category: 'Vegetables',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxhQ-ajiE_JyGzn0ZPNoo-mwVDrc2M8WpV1DGQwbbc7GD26I37feqHWtjVheQZirNr_8v8DSw-4jFAE2zekFK9Kwb20gKp360R9RNkNHA_G9SxcmAX3RaXHRiGCdmifeaHmbo0yg9JzaAKf4c9HDSLRBB6IbFdLxM7kt41vxzPGvGP9q1F7bJln061ze6kjy_PWMmsM9GzNymAGKc6kE5V1EAw2jFbo-9M9PappA0280WbbsRyXDrSqodedwBfwymHPVsJQ-IGJLw',
    rating: 4.6,
    reviews: 142,
    description: 'Sweet and crunchy baby carrots, a perfect healthy snack for kids and adults alike.'
  },
  {
    id: '6',
    name: 'Winter Strawberries',
    price: 180,
    originalPrice: 220,
    unit: '200g',
    category: 'Fruits',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdTTc8a2J8_Yoa8tc8dgmr-Fa1JEvu-BbErkC1DWH2DpjEwk_fPEGcCxWrlUX5Y3GYdWr1VKrqXE508wg6lH8uW2fz1Od0YV7V9dM0TJZRJaqe6XGpvizWCJcVlIgyhw5jLVnU0BpQKfWtyUaEVlc6c71rwIWPOoRneSdZsLZGx-h7T3lLgf9561E9KWyalrDp0zapgCDEVYsQvqy2XuRNf8ottKy7p1pjKPmAY9BhejsxN5BIN_Od5btTicqF_GnrV4SrSfisd3A',
    tag: 'Sale',
    rating: 4.8,
    reviews: 95,
    description: 'Juicy, sweet winter strawberries, handpicked for maximum freshness.'
  },
  {
    id: '7',
    name: 'White Cauliflower',
    price: 45,
    unit: 'Per Unit',
    category: 'Vegetables',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD236udXJrg9pGIaOb4f6WLu72daEIXCh_YQyccUmv6Cts372rDUJt9f5uILXz-2Gye4r-T_vptLxJuBTu_YfRcji13j5sRtBysct1kEsaXqZ8Y8muCSHvgzhCoHCc9WBYhWo45qYwVNDYOvMoJ5sSxSs7f9rAajqq2qDCGvtALmal4JauHAmw_plQ69KsPWEdO4O4_orB6H0bV3aWBYYTSKdE70IPrhIjRIbbGJbDH2J1zAgM16K5rOfiPyLR3Sm09vxEpLZThTPc',
    rating: 4.4,
    reviews: 78,
    description: 'Locally grown white cauliflower, firm and fresh from the farm.'
  },
  {
    id: '8',
    name: 'Bell Pepper Trio',
    price: 140,
    unit: '3 Units',
    category: 'Vegetables',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBh_qCSItVPnk6agz9mZynBscCnfOmR4EFGGpqh-yMDoFkNzulxyX3i6sro6Aq5ulB0FpEM7qN3nJKYuVDpR-VF-YziXf_r8kIEmqLuuSGy-pxjAdpR4aQBqCVFahOso5bPVL-bZvtU3yQJQjh1fBcKe0qKETlCl7u-yGeh4X01V24qN4xz4HkKf2hDOJlyrZJ8BZ55fE-0mQAeWSekdC2rY-CWuz9YvVG4RGM-_yhpG_thbpTQioBGae-O7VnU7zyaYKLbXdYlMSY',
    rating: 4.6,
    reviews: 112,
    description: 'A colorful trio of red, yellow, and green bell peppers, rich in vitamins.'
  },
  {
    id: '9',
    name: 'Purple Garlic',
    price: 35,
    unit: '100g',
    category: 'Vegetables',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtc8l3KBzpuQlYTrLdeAaORmCd7thv4gFb3aemX1N5THMJT3xMswrtVYByDO2Barg1rU9PmUhmVGY9glXAL5FV9QWrKLB8-0dKmUcgbSX_SRLjKsycLHSGgqCwfVGAWdDb52KhBE6zb7JvNCQrUFiIHGhITKOSMvKj0djxOO4C-rNmERWTh5IJ0wlPjiv7MxRL3VmhveUju_Pe_obkMlJ0BhVQnrWMRHHUjUWjWfBWVWi3gr8LMckhkpbrrSEJh53DzeorGue9Qtw',
    rating: 4.7,
    reviews: 64,
    description: 'Aromatic purple garlic, known for its strong flavor and medicinal properties.'
  },
  {
    id: '10',
    name: 'The Salad Box',
    price: 299,
    unit: '1.5kg',
    category: 'Vegetables',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlq8E4Txksrbs6_4KfmzDKWRmdwnmFz4FdnwjKhYouewyydH3sxrgEX6TUhCeFtaaCos2xX-3t7l254WEHe8JhLl4ecIDx2SW_7Br3pdNPWMgwvtZB9o8iES5JntAidVET9r4H6ZfNucIF6CRSJpK62-HG9voK2i_cOxnM6NdLsbLhUWPoyecMxUGSXZrXyNXDApAFovINYTMxIjrpsGpCYdnZQY9v9jIrr3ehdTnBCwXgLgtZHWGBJmHt1DMQrhqJOdj73lAGVfk',
    tag: 'Top Rated',
    rating: 4.9,
    reviews: 186,
    description: 'A curated box of fresh greens and vegetables, perfect for a week of healthy salads.'
  },
  {
    id: '11',
    name: 'Zesty Lemons',
    price: 30,
    unit: '4 Units',
    category: 'Fruits',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDiziSA1PANfVqd4VARwUYA7eVP_6a1FzJMQATd1xFSIEYK-ucWFSXeaTFgolaHH2yG0HapEA7IonSpWmaSSQcRC4s48Ne_Evytiqj5LEniw9lbG1hlu-h1tLaPptxC3Ucx74r6-hUDm0SNo8_qBer4KkEUH9KdKjWHSeVoCeCueKNDIdUCmyN49NErYc-xJcTeR4F3AFeFgFOBEKKZT4rLcTGh4R_CJdh0wxXOrUHjDiFC9ZZHBCWwNhqDXwCT7yMtpsIgJj2oykM',
    rating: 4.5,
    reviews: 230,
    description: 'Juicy and aromatic lemons, perfect for refreshing drinks and culinary use.'
  },
  {
    id: '12',
    name: 'Farm Carrots',
    price: 50,
    unit: '1kg',
    category: 'Vegetables',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADBgtsvibTLDxTFrlbO_WVMqn4sr61T9AkoYN8xYGSV8r4Mc97olCcSJ3b8ZRksCitqBvjNELFCTDPPnIe7Pc9UO5xIEvgibtv_hK3Y0sMLtqpx51JJr64oCROoyDiJLgw6AMSxWqMxLKR95AqjsqWx0-eYh6ssiye6HvgoNIqFP-LDP4YdTQznT1BYSPtBpFGcMRFos7yI5p3hYaQY6FAkb-P0PsUOg7KcVPpKn6bt7wxZE3oToYfbelRhpGQJdCMwuO95Wezh0U',
    rating: 4.6,
    reviews: 156,
    description: 'Vibrant orange farm carrots, rich in beta-carotene and naturally sweet.'
  },
  {
    id: '13',
    name: 'Organic Bananas',
    price: 65,
    originalPrice: 80,
    unit: '1kg',
    category: 'Fruits',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDooBzIpnqpounVszTDTQLpUV6k867sNFIrlb7i8yyPpkG8y-Vg0qMQ-xmzzDQyXBlMgEshO46VL71Y6OwxqKxAboFpoty2DV_U6ESiLXlxjGHH2wmaRfjHY0zEuAm6nG0zdNi7Jgm8Yr9BL0sLtNRgDKE6B6O5c5tjFv_-2XurTH6OQdSexKC7jkennu4xKhxotpKxl4s_epAANOwS9bUZiyXrv5Mv0f5y3uzzaRW7KTyenSy7oxT2D3kpsBICx5tFCbW9BvG-ozg',
    tag: 'Bestseller',
    rating: 4.5,
    reviews: 128,
    description: 'Naturally ripened organic bananas, free from chemicals and full of nutrients.'
  },
  {
    id: '14',
    name: 'Alphonso Mangoes',
    price: 450,
    originalPrice: 600,
    unit: '1 Dozen',
    category: 'Fruits',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQnUHcuDRdUFt-IlgUiSTtGWjh1iW5xr8eTBPExPFXVW6DrchsCIEViDg5FDNwrJwl4bPZEAfhC0poTGjMIQw-Apj0_GwTMJk_LMP5HpuLYZp6PUVbVfGgpyinR5wXbqMnKP0Obm5M0Q4pAgU8mNLWyOQgwYXowzBRG1yRvyRrI11-J19WTatM9lbTcov_96puzsZY-q-yX3vH5xUkuzXFkkx6dGSYskEsBEB49UZdohjigsp1wYis1pczaDzyudviUKnP_7vU-3c',
    tag: 'Freshly Picked',
    rating: 4.9,
    reviews: 342,
    description: 'The king of mangoes, Alphonso, known for its rich flavor and buttery texture.'
  },
  {
    id: '15',
    name: 'Fresh Broccoli',
    price: 85,
    originalPrice: 110,
    unit: '500g',
    category: 'Vegetables',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIpoDLs-UzpoYVH-SsZwSm9kwjG90pubjfJu7I5I8XQ81z13vG84liBt6gOinwLDnY8gfkN2LrF2iG4f8RuDRT9iQ5PSB5SKVWtgfas9bCZBWYt1j1kxrGIEjWvXScvrmRLtQf1uOJBb9hkwkMPbA7wsMgWc-Cv_FXsgGQWuTMMAY96y80_V8xU-NykiNyj6-_yZbC_JT_gprAfOOi0Z4w9QwCShlLJete40z74XjW0CWpdkT0rzzS1z9VffUY67PQFfAT2INwzAo',
    tag: 'Top Rated',
    rating: 4.7,
    reviews: 156,
    description: 'Crisp green broccoli florets, packed with fiber and essential nutrients.'
  }
];

export const CATEGORIES = [
  { name: 'Fruits', icon: Apple },
  { name: 'Vegetables', icon: Carrot },
  { name: 'Dairy', icon: Milk },
  { name: 'Bakery', icon: ShoppingBasket },
  { name: 'Snacks', icon: Zap },
  { name: 'Pantry', icon: Package },
];

export const ICONS = {
  Leaf,
  Milk,
  Apple,
  Carrot,
  ShoppingBasket,
  Zap,
  Star,
  TrendingUp,
  Package,
  Users,
  LayoutDashboard,
  ShoppingCart,
  User,
  Search,
  ChevronRight,
  ChevronLeft,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
  Bell,
  ShieldCheck,
  Truck,
  RotateCcw,
  Info,
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  MessageSquare,
  Printer,
  Eye,
  AlertTriangle,
  CheckCircle2,
  Sun,
  Moon,
  CloudSun
};
