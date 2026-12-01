import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerCatalogListingRentalQuoteResponseDataLines {
  key: CreateBuyerCatalogListingRentalQuoteResponseDataLinesKeyEnum;
  label: string;
  /**
   * Negative for a discount.
   */
  cents: number;
}

export enum CreateBuyerCatalogListingRentalQuoteResponseDataLinesKeyEnum {
  Rent = 'rent',
  DamageWaiver = 'damage_waiver',
  Seasonal = 'seasonal',
  LengthDiscount = 'length_discount',
  LastMinute = 'last_minute',
  PerkDiscount = 'perk_discount',
  Cleaning = 'cleaning'
}

export function CreateBuyerCatalogListingRentalQuoteResponseDataLinesFromJSON(json: any): CreateBuyerCatalogListingRentalQuoteResponseDataLines {
  return CreateBuyerCatalogListingRentalQuoteResponseDataLinesFromJSONTyped(json, false);
}

export function CreateBuyerCatalogListingRentalQuoteResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingRentalQuoteResponseDataLines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'cents': json['cents'],
  };
}

export function CreateBuyerCatalogListingRentalQuoteResponseDataLinesToJSON(value?: CreateBuyerCatalogListingRentalQuoteResponseDataLines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'cents': value.cents,
  };
}

