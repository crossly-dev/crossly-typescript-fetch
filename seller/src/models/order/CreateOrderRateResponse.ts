import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderRateResponse {
  rates: Array<any>;
}

export function CreateOrderRateResponseFromJSON(json: any): CreateOrderRateResponse {
  return CreateOrderRateResponseFromJSONTyped(json, false);
}

export function CreateOrderRateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderRateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rates': json['rates'],
  };
}

export function CreateOrderRateResponseToJSON(value?: CreateOrderRateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rates': value.rates,
  };
}

