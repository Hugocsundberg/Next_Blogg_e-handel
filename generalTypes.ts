export interface Image {
  _ref: string;
  _type: string;
}

export interface Slug {
  _type: string;
  current: string;
}

export interface AboutMe {
  title: string;
  slug: Slug;
}

export interface Settings {
  aboutMe?: AboutMe;
  message?: string;
  messageImage?: Image;
}

export interface ImageHW {
  asset: Image;
  imageHeight: number;
  imageWidth: number;
  alt?: string;
}

export interface PostLight {
  created: string;
  excerpt: string;
  imageUrl?: string;
  aspectRatio: number;
  altText?: string;
  slug: string;
  title: string;
  imageHeight: number;
  imageWidth: number;
}

export interface PostFull extends PostLight {
  body: Array<{ _type: string; [key: string]: unknown }>;
  productSlug?: string;
  productSold?: boolean;
}

export interface Product {
  _createdAt: string;
  _updatedAt: string;
  desc?: string;
  images: Array<ImageHW>;
  price: number;
  title: string;
  alt?: string;
  slug: Slug;
  sold: boolean;
  id: string;
  productHeight: number;
  productWidth: number;
  productDept?: number;
}

export interface NavOption {
  isActive: boolean;
  text: string;
  image: string;
  link: string;
}

export interface BreakPoints {
  S: number;
  M: number;
  L: number;
  XL?: number;
}

export interface ScreenSizes {
  S: number;
  M: number;
  L: number;
  XL: number;
}

