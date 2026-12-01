import { exists, mapValues } from '../../runtime.ts';
export interface CreateCosmDesignerChainUnlockRequest {
  subjectId: string;
  cosmeticId: string;
}

export function CreateCosmDesignerChainUnlockRequestFromJSON(json: any): CreateCosmDesignerChainUnlockRequest {
  return CreateCosmDesignerChainUnlockRequestFromJSONTyped(json, false);
}

export function CreateCosmDesignerChainUnlockRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerChainUnlockRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'cosmeticId': json['cosmeticId'],
  };
}

export function CreateCosmDesignerChainUnlockRequestToJSON(value?: CreateCosmDesignerChainUnlockRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subjectId': value.subjectId,
    'cosmeticId': value.cosmeticId,
  };
}

