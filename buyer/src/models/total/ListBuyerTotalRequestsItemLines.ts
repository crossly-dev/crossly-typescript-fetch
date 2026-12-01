import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerTotalRequestsItemLines {
  platformListingId: string;
  quantity: number;
}

export function ListBuyerTotalRequestsItemLinesFromJSON(json: any): ListBuyerTotalRequestsItemLines {
  return ListBuyerTotalRequestsItemLinesFromJSONTyped(json, false);
}

export function ListBuyerTotalRequestsItemLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerTotalRequestsItemLines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'quantity': json['quantity'],
  };
}

export function ListBuyerTotalRequestsItemLinesToJSON(value?: ListBuyerTotalRequestsItemLines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'quantity': value.quantity,
  };
}

