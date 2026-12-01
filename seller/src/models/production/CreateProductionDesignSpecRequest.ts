import { exists, mapValues } from '../../runtime.ts';
export interface CreateProductionDesignSpecRequest {
  category: CreateProductionDesignSpecRequestCategoryEnum;
  materialTier: CreateProductionDesignSpecRequestMaterialTierEnum;
  complexity: CreateProductionDesignSpecRequestComplexityEnum;
  packaging: CreateProductionDesignSpecRequestPackagingEnum;
  customHardware?: boolean;
}

export enum CreateProductionDesignSpecRequestCategoryEnum {
  Other = 'other',
  Tee = 'tee',
  Hoodie = 'hoodie',
  Outerwear = 'outerwear',
  Headwear = 'headwear',
  Pants = 'pants',
  Pins = 'pins',
  Jewelry = 'jewelry',
  Bag = 'bag',
  Socks = 'socks',
  Belt = 'belt',
  Eyewear = 'eyewear',
  Sneakers = 'sneakers',
  Slides = 'slides',
  FigureResin = 'figure_resin',
  FigureVinyl = 'figure_vinyl',
  TradingCards = 'trading_cards'
}/**
*/
export enum CreateProductionDesignSpecRequestMaterialTierEnum {
  Standard = 'standard',
  Premium = 'premium',
  Luxury = 'luxury'
}/**
*/
export enum CreateProductionDesignSpecRequestComplexityEnum {
  Simple = 'simple',
  Moderate = 'moderate',
  Complex = 'complex'
}/**
*/
export enum CreateProductionDesignSpecRequestPackagingEnum {
  Box = 'box',
  Poly = 'poly',
  PremiumBox = 'premium_box'
}

export function CreateProductionDesignSpecRequestFromJSON(json: any): CreateProductionDesignSpecRequest {
  return CreateProductionDesignSpecRequestFromJSONTyped(json, false);
}

export function CreateProductionDesignSpecRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionDesignSpecRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'category': json['category'],
    'materialTier': json['materialTier'],
    'complexity': json['complexity'],
    'packaging': json['packaging'],
    'customHardware': !exists(json, 'customHardware') ? undefined : json['customHardware'],
  };
}

export function CreateProductionDesignSpecRequestToJSON(value?: CreateProductionDesignSpecRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'category': value.category,
    'materialTier': value.materialTier,
    'complexity': value.complexity,
    'packaging': value.packaging,
    'customHardware': value.customHardware,
  };
}

