import { exists, mapValues } from '../../runtime.ts';
export interface ListBrandingDropBuyersItem {
  buyer?: string | null;
  units: number;
  purchaseId?: string | null;
  claimedAt: string;
}

export function ListBrandingDropBuyersItemFromJSON(json: any): ListBrandingDropBuyersItem {
  return ListBrandingDropBuyersItemFromJSONTyped(json, false);
}

export function ListBrandingDropBuyersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropBuyersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'buyer': !exists(json, 'buyer') ? undefined : json['buyer'],
    'units': json['units'],
    'purchaseId': !exists(json, 'purchaseId') ? undefined : json['purchaseId'],
    'claimedAt': json['claimedAt'],
  };
}

export function ListBrandingDropBuyersItemToJSON(value?: ListBrandingDropBuyersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'buyer': value.buyer,
    'units': value.units,
    'purchaseId': value.purchaseId,
    'claimedAt': value.claimedAt,
  };
}

