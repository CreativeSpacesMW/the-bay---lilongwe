
export interface MenuItem {
  name: string;
  price: number;
  description?: string;
}

export interface MenuSlide {
  category: string;
  items: MenuItem[];
}

export interface RestaurantInfo {
  name: string;
  location: string;
  contact: string;
}

export interface MenuData {
  restaurant_info: RestaurantInfo;
  menu_slides: MenuSlide[];
}

export enum ReservationType {
  STANDARD = 'Standard Table',
  TAWA = 'Bay Tawa Special'
}
