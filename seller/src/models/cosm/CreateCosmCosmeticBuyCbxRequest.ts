import { exists, mapValues } from '../../runtime.ts';
export interface CreateCosmCosmeticBuyCbxRequest {
  subjectId: string;
  requestKey: string;
}

export function CreateCosmCosmeticBuyCbxRequestFromJSON(json: any): CreateCosmCosmeticBuyCbxRequest {
  return CreateCosmCosmeticBuyCbxRequestFromJSONTyped(json, false);
}

export function CreateCosmCosmeticBuyCbxRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmCosmeticBuyCbxRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'requestKey': json['requestKey'],
  };
}

export function CreateCosmCosmeticBuyCbxRequestToJSON(value?: CreateCosmCosmeticBuyCbxRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subjectId': value.subjectId,
    'requestKey': value.requestKey,
  };
}

