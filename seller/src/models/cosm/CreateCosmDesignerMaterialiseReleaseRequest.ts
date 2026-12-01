import { exists, mapValues } from '../../runtime.ts';
export interface CreateCosmDesignerMaterialiseReleaseRequest {
  mintRequestId: string;
  reason: string;
}

export function CreateCosmDesignerMaterialiseReleaseRequestFromJSON(json: any): CreateCosmDesignerMaterialiseReleaseRequest {
  return CreateCosmDesignerMaterialiseReleaseRequestFromJSONTyped(json, false);
}

export function CreateCosmDesignerMaterialiseReleaseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerMaterialiseReleaseRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mintRequestId': json['mintRequestId'],
    'reason': json['reason'],
  };
}

export function CreateCosmDesignerMaterialiseReleaseRequestToJSON(value?: CreateCosmDesignerMaterialiseReleaseRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mintRequestId': value.mintRequestId,
    'reason': value.reason,
  };
}

