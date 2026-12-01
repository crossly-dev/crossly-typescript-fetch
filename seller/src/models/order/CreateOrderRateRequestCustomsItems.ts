import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderRateRequestCustomsItems {
  description: string;
  quantity: number;
  /**
   * Per unit, in the declaration's currency (USD).
   */
  valueCents: number;
  originCountry: string;
  /**
   * Per unit; omitted = the parcel weight split across the lines.
   */
  weightOz?: number;
  hsCode?: string;
}

export function CreateOrderRateRequestCustomsItemsFromJSON(json: any): CreateOrderRateRequestCustomsItems {
  return CreateOrderRateRequestCustomsItemsFromJSONTyped(json, false);
}

export function CreateOrderRateRequestCustomsItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderRateRequestCustomsItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'description': json['description'],
    'quantity': json['quantity'],
    'valueCents': json['valueCents'],
    'originCountry': json['originCountry'],
    'weightOz': !exists(json, 'weightOz') ? undefined : json['weightOz'],
    'hsCode': !exists(json, 'hsCode') ? undefined : json['hsCode'],
  };
}

export function CreateOrderRateRequestCustomsItemsToJSON(value?: CreateOrderRateRequestCustomsItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'description': value.description,
    'quantity': value.quantity,
    'valueCents': value.valueCents,
    'originCountry': value.originCountry,
    'weightOz': value.weightOz,
    'hsCode': value.hsCode,
  };
}

