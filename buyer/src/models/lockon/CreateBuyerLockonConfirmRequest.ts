import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerLockonConfirmRequest {
  ns: string;
  value: string;
}

export function CreateBuyerLockonConfirmRequestFromJSON(json: any): CreateBuyerLockonConfirmRequest {
  return CreateBuyerLockonConfirmRequestFromJSONTyped(json, false);
}

export function CreateBuyerLockonConfirmRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLockonConfirmRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ns': json['ns'],
    'value': json['value'],
  };
}

export function CreateBuyerLockonConfirmRequestToJSON(value?: CreateBuyerLockonConfirmRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ns': value.ns,
    'value': value.value,
  };
}

