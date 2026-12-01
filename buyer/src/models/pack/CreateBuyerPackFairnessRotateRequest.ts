import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerPackFairnessRotateRequest {
  clientSeed?: string | null;
}

export function CreateBuyerPackFairnessRotateRequestFromJSON(json: any): CreateBuyerPackFairnessRotateRequest {
  return CreateBuyerPackFairnessRotateRequestFromJSONTyped(json, false);
}

export function CreateBuyerPackFairnessRotateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerPackFairnessRotateRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'clientSeed': !exists(json, 'clientSeed') ? undefined : json['clientSeed'],
  };
}

export function CreateBuyerPackFairnessRotateRequestToJSON(value?: CreateBuyerPackFairnessRotateRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'clientSeed': value.clientSeed,
  };
}

