import { exists, mapValues } from '../../runtime.ts';
export interface CreateProductionDesignSpecResponsePrefsSpec {
  category: CreateProductionDesignSpecResponsePrefsSpecCategoryEnum;
  materialTier: CreateProductionDesignSpecResponsePrefsSpecMaterialTierEnum;
  complexity: CreateProductionDesignSpecResponsePrefsSpecComplexityEnum;
  packaging: CreateProductionDesignSpecResponsePrefsSpecPackagingEnum;
  /**
   * Custom hardware / molds (zippers, buckles, outsoles…) — bumps tooling.
   */
  customHardware?: boolean | null;
}

export enum CreateProductionDesignSpecResponsePrefsSpecCategoryEnum {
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
export enum CreateProductionDesignSpecResponsePrefsSpecMaterialTierEnum {
  Standard = 'standard',
  Premium = 'premium',
  Luxury = 'luxury'
}/**
*/
export enum CreateProductionDesignSpecResponsePrefsSpecComplexityEnum {
  Simple = 'simple',
  Moderate = 'moderate',
  Complex = 'complex'
}/**
*/
export enum CreateProductionDesignSpecResponsePrefsSpecPackagingEnum {
  Box = 'box',
  Poly = 'poly',
  PremiumBox = 'premium_box'
}

export function CreateProductionDesignSpecResponsePrefsSpecFromJSON(json: any): CreateProductionDesignSpecResponsePrefsSpec {
  return CreateProductionDesignSpecResponsePrefsSpecFromJSONTyped(json, false);
}

export function CreateProductionDesignSpecResponsePrefsSpecFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionDesignSpecResponsePrefsSpec {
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

export function CreateProductionDesignSpecResponsePrefsSpecToJSON(value?: CreateProductionDesignSpecResponsePrefsSpec | null): any {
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

