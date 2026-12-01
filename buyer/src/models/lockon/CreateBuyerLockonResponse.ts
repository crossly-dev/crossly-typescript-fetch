import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerLockonResponse {
  id: string;
  status: string;
}

export function CreateBuyerLockonResponseFromJSON(json: any): CreateBuyerLockonResponse {
  return CreateBuyerLockonResponseFromJSONTyped(json, false);
}

export function CreateBuyerLockonResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLockonResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
  };
}

export function CreateBuyerLockonResponseToJSON(value?: CreateBuyerLockonResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
  };
}

