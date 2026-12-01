import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleFreightRequestAnswerResponseDataLines {
  platformListingId: string;
  title?: string | null;
  quantity: number;
}

export function CreateWholesaleFreightRequestAnswerResponseDataLinesFromJSON(json: any): CreateWholesaleFreightRequestAnswerResponseDataLines {
  return CreateWholesaleFreightRequestAnswerResponseDataLinesFromJSONTyped(json, false);
}

export function CreateWholesaleFreightRequestAnswerResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleFreightRequestAnswerResponseDataLines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'quantity': json['quantity'],
  };
}

export function CreateWholesaleFreightRequestAnswerResponseDataLinesToJSON(value?: CreateWholesaleFreightRequestAnswerResponseDataLines | null): any {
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

