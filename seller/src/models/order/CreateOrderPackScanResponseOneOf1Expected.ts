import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderPackScanResponseOneOf1Expected {
  title: string;
  sku?: string | null;
}

export function CreateOrderPackScanResponseOneOf1ExpectedFromJSON(json: any): CreateOrderPackScanResponseOneOf1Expected {
  return CreateOrderPackScanResponseOneOf1ExpectedFromJSONTyped(json, false);
}

export function CreateOrderPackScanResponseOneOf1ExpectedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPackScanResponseOneOf1Expected {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
  };
}

export function CreateOrderPackScanResponseOneOf1ExpectedToJSON(value?: CreateOrderPackScanResponseOneOf1Expected | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'sku': value.sku,
  };
}

