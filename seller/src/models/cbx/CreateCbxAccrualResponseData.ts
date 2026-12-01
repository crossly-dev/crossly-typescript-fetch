import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxAccrualResponseData {
  duplicate: boolean;
  sourceExternalId?: string | null;
}

export function CreateCbxAccrualResponseDataFromJSON(json: any): CreateCbxAccrualResponseData {
  return CreateCbxAccrualResponseDataFromJSONTyped(json, false);
}

export function CreateCbxAccrualResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAccrualResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'duplicate': json['duplicate'],
    'sourceExternalId': !exists(json, 'sourceExternalId') ? undefined : json['sourceExternalId'],
  };
}

export function CreateCbxAccrualResponseDataToJSON(value?: CreateCbxAccrualResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'duplicate': value.duplicate,
    'sourceExternalId': value.sourceExternalId,
  };
}

