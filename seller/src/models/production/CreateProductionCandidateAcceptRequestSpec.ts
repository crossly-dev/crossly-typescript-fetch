import { exists, mapValues } from '../../runtime.ts';
export interface CreateProductionCandidateAcceptRequestSpec {
  category: CreateProductionCandidateAcceptRequestSpecCategoryEnum;
  materialTier: CreateProductionCandidateAcceptRequestSpecMaterialTierEnum;
  complexity: CreateProductionCandidateAcceptRequestSpecComplexityEnum;
  packaging: CreateProductionCandidateAcceptRequestSpecPackagingEnum;
  customHardware?: boolean;
}

export enum CreateProductionCandidateAcceptRequestSpecCategoryEnum {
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
export enum CreateProductionCandidateAcceptRequestSpecMaterialTierEnum {
  Standard = 'standard',
  Premium = 'premium',
  Luxury = 'luxury'
}/**
*/
export enum CreateProductionCandidateAcceptRequestSpecComplexityEnum {
  Simple = 'simple',
  Moderate = 'moderate',
  Complex = 'complex'
}/**
*/
export enum CreateProductionCandidateAcceptRequestSpecPackagingEnum {
  Box = 'box',
  Poly = 'poly',
  PremiumBox = 'premium_box'
}

export function CreateProductionCandidateAcceptRequestSpecFromJSON(json: any): CreateProductionCandidateAcceptRequestSpec {
  return CreateProductionCandidateAcceptRequestSpecFromJSONTyped(json, false);
}

export function CreateProductionCandidateAcceptRequestSpecFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionCandidateAcceptRequestSpec {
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

export function CreateProductionCandidateAcceptRequestSpecToJSON(value?: CreateProductionCandidateAcceptRequestSpec | null): any {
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

