import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxBoostResponseData {
  boostId: string;
  status: string;
}

export function CreateCbxBoostResponseDataFromJSON(json: any): CreateCbxBoostResponseData {
  return CreateCbxBoostResponseDataFromJSONTyped(json, false);
}

export function CreateCbxBoostResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxBoostResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'boostId': json['boostId'],
    'status': json['status'],
  };
}

export function CreateCbxBoostResponseDataToJSON(value?: CreateCbxBoostResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'boostId': value.boostId,
    'status': value.status,
  };
}

