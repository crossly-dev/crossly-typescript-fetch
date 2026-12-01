import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerCatalogListingRentalQuoteResponseDataCancellationTiers,
  CreateBuyerCatalogListingRentalQuoteResponseDataCancellationTiersFromJSON,
  CreateBuyerCatalogListingRentalQuoteResponseDataCancellationTiersFromJSONTyped,
  CreateBuyerCatalogListingRentalQuoteResponseDataCancellationTiersToJSON,
} from './CreateBuyerCatalogListingRentalQuoteResponseDataCancellationTiers.ts';

/**
 * Free cancellation and the buy-out, so the widget can say it before payment.
 */
export interface CreateBuyerCatalogListingRentalQuoteResponseDataCancellation {
  preset: CreateBuyerCatalogListingRentalQuoteResponseDataCancellationPresetEnum;
  tiers: Array<CreateBuyerCatalogListingRentalQuoteResponseDataCancellationTiers>;
}

export enum CreateBuyerCatalogListingRentalQuoteResponseDataCancellationPresetEnum {
  Custom = 'custom',
  Moderate = 'moderate',
  Strict = 'strict',
  Flexible = 'flexible'
}

export function CreateBuyerCatalogListingRentalQuoteResponseDataCancellationFromJSON(json: any): CreateBuyerCatalogListingRentalQuoteResponseDataCancellation {
  return CreateBuyerCatalogListingRentalQuoteResponseDataCancellationFromJSONTyped(json, false);
}

export function CreateBuyerCatalogListingRentalQuoteResponseDataCancellationFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingRentalQuoteResponseDataCancellation {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'preset': json['preset'],
    'tiers': ((json['tiers'] as Array<any>).map(CreateBuyerCatalogListingRentalQuoteResponseDataCancellationTiersFromJSON)),
  };
}

export function CreateBuyerCatalogListingRentalQuoteResponseDataCancellationToJSON(value?: CreateBuyerCatalogListingRentalQuoteResponseDataCancellation | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'preset': value.preset,
    'tiers': ((value.tiers as Array<any>).map(CreateBuyerCatalogListingRentalQuoteResponseDataCancellationTiersToJSON)),
  };
}

