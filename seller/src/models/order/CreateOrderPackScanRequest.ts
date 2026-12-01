import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderPackScanRequest {
  code: string;
}

export function CreateOrderPackScanRequestFromJSON(json: any): CreateOrderPackScanRequest {
  return CreateOrderPackScanRequestFromJSONTyped(json, false);
}

export function CreateOrderPackScanRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPackScanRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
  };
}

export function CreateOrderPackScanRequestToJSON(value?: CreateOrderPackScanRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
  };
}

