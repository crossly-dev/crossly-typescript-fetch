import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerWholesaleFreightRequestResponseDataLines {
  platformListingId: string;
  title?: string | null;
  quantity: number;
}

export function CreateBuyerWholesaleFreightRequestResponseDataLinesFromJSON(json: any): CreateBuyerWholesaleFreightRequestResponseDataLines {
  return CreateBuyerWholesaleFreightRequestResponseDataLinesFromJSONTyped(json, false);
}

export function CreateBuyerWholesaleFreightRequestResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleFreightRequestResponseDataLines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'quantity': json['quantity'],
  };
}

export function CreateBuyerWholesaleFreightRequestResponseDataLinesToJSON(value?: CreateBuyerWholesaleFreightRequestResponseDataLines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'title': value.title,
    'quantity': value.quantity,
  };
}

