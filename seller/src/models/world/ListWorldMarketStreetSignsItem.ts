import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldMarketStreetSignsItem {
  plotId: string;
  plotIndex: number;
  mode: ListWorldMarketStreetSignsItemModeEnum;
  priceCents: number;
  per: ListWorldMarketStreetSignsItemPerEnum;
  seller: ListWorldMarketStreetSignsItemSellerEnum;
}

export enum ListWorldMarketStreetSignsItemModeEnum {
  Sale = 'sale',
  Rent = 'rent'
}/**
*/
export enum ListWorldMarketStreetSignsItemPerEnum {
  Week = 'week',
  Once = 'once'
}/**
*/
export enum ListWorldMarketStreetSignsItemSellerEnum {
  Crossly = 'crossly',
  Owner = 'owner'
}

export function ListWorldMarketStreetSignsItemFromJSON(json: any): ListWorldMarketStreetSignsItem {
  return ListWorldMarketStreetSignsItemFromJSONTyped(json, false);
}

export function ListWorldMarketStreetSignsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldMarketStreetSignsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'plotId': json['plotId'],
    'plotIndex': json['plotIndex'],
    'mode': json['mode'],
    'priceCents': json['priceCents'],
    'per': json['per'],
    'seller': json['seller'],
  };
}

export function ListWorldMarketStreetSignsItemToJSON(value?: ListWorldMarketStreetSignsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'plotId': value.plotId,
    'plotIndex': value.plotIndex,
    'mode': value.mode,
    'priceCents': value.priceCents,
    'per': value.per,
    'seller': value.seller,
  };
}

