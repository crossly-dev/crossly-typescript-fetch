import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleQuoteAnswerRequestItems {
  itemId: string;
  unitPriceCents: number;
}

export function CreateWholesaleQuoteAnswerRequestItemsFromJSON(json: any): CreateWholesaleQuoteAnswerRequestItems {
  return CreateWholesaleQuoteAnswerRequestItemsFromJSONTyped(json, false);
}

export function CreateWholesaleQuoteAnswerRequestItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleQuoteAnswerRequestItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemId': json['itemId'],
    'unitPriceCents': json['unitPriceCents'],
  };
}

export function CreateWholesaleQuoteAnswerRequestItemsToJSON(value?: CreateWholesaleQuoteAnswerRequestItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemId': value.itemId,
    'unitPriceCents': value.unitPriceCents,
  };
}

