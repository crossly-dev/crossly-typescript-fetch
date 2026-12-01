import { exists, mapValues } from '../../runtime.ts';
export interface CreateSourcingReceiptRequestItems {
  description: string;
  priceCents: any | null;
}

export function CreateSourcingReceiptRequestItemsFromJSON(json: any): CreateSourcingReceiptRequestItems {
  return CreateSourcingReceiptRequestItemsFromJSONTyped(json, false);
}

export function CreateSourcingReceiptRequestItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSourcingReceiptRequestItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'description': json['description'],
    'priceCents': json['priceCents'],
  };
}

export function CreateSourcingReceiptRequestItemsToJSON(value?: CreateSourcingReceiptRequestItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'description': value.description,
    'priceCents': value.priceCents,
  };
}

