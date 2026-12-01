import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCatalogListingRentalResponseDataOptionsCancellation {
  preset: GetBuyerCatalogListingRentalResponseDataOptionsCancellationPresetEnum;
  tiers: Array<{ [key: string]: any; }>;
}

export enum GetBuyerCatalogListingRentalResponseDataOptionsCancellationPresetEnum {
  Custom = 'custom',
  Moderate = 'moderate',
  Strict = 'strict',
  Flexible = 'flexible'
}

export function GetBuyerCatalogListingRentalResponseDataOptionsCancellationFromJSON(json: any): GetBuyerCatalogListingRentalResponseDataOptionsCancellation {
  return GetBuyerCatalogListingRentalResponseDataOptionsCancellationFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingRentalResponseDataOptionsCancellationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponseDataOptionsCancellation {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'preset': json['preset'],
    'tiers': json['tiers'],
  };
}

export function GetBuyerCatalogListingRentalResponseDataOptionsCancellationToJSON(value?: GetBuyerCatalogListingRentalResponseDataOptionsCancellation | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'preset': value.preset,
    'tiers': value.tiers,
  };
}

