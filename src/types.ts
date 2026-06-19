export interface Property {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  images: string[];
  specs: {
    beds?: number;
    baths?: number;
    area: string;
    units?: number;
    type?: string;
    status: string;
  };
  features: string[];
  roi: {
    rentalYield: number;
    appreciationRate: number;
  };
}

export interface Inquiry {
  id: string;
  fullName: string;
  email: string;
  inquiryType: string;
  message: string;
  status: 'Pending' | 'Contacted' | 'Scheduled';
  date: string;
  propertyName?: string;
}
