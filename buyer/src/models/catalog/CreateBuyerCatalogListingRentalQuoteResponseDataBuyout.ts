import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerCatalogListingRentalQuoteResponseDataBuyout {
  enabled: boolean;
  priceCents?: number | null;
  creditBps: number;
}

export function CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutFromJSON(json: any): CreateBuyerCatalogListingRentalQuoteResponseDataBuyout {
  return CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutFromJSONTyped(json, false);
}

export function CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingRentalQuoteResponseDataBuyout {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'creditBps': json['creditBps'],
  };
}

export function CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutToJSON(value?: CreateBuyerCatalogListingRentalQuoteResponseDataBuyout | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'priceCents': value.priceCents,
    'creditBps': value.creditBps,
  };
}

