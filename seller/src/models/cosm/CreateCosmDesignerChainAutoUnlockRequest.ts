import { exists, mapValues } from '../../runtime.ts';
export interface CreateCosmDesignerChainAutoUnlockRequest {
  cosmeticId: string;
  subjectId: string;
  enabled: boolean;
}

export function CreateCosmDesignerChainAutoUnlockRequestFromJSON(json: any): CreateCosmDesignerChainAutoUnlockRequest {
  return CreateCosmDesignerChainAutoUnlockRequestFromJSONTyped(json, false);
}

export function CreateCosmDesignerChainAutoUnlockRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerChainAutoUnlockRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cosmeticId': json['cosmeticId'],
    'subjectId': json['subjectId'],
    'enabled': json['enabled'],
  };
}

export function CreateCosmDesignerChainAutoUnlockRequestToJSON(value?: CreateCosmDesignerChainAutoUnlockRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cosmeticId': value.cosmeticId,
    'subjectId': value.subjectId,
    'enabled': value.enabled,
  };
}

