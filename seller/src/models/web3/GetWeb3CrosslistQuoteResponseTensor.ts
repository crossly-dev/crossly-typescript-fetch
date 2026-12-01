import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3CrosslistQuoteResponseTensor {
  available: boolean;
  reason?: string | null;
}

export function GetWeb3CrosslistQuoteResponseTensorFromJSON(json: any): GetWeb3CrosslistQuoteResponseTensor {
  return GetWeb3CrosslistQuoteResponseTensorFromJSONTyped(json, false);
}

export function GetWeb3CrosslistQuoteResponseTensorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CrosslistQuoteResponseTensor {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'available': json['available'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function GetWeb3CrosslistQuoteResponseTensorToJSON(value?: GetWeb3CrosslistQuoteResponseTensor | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'available': value.available,
    'reason': value.reason,
  };
}

