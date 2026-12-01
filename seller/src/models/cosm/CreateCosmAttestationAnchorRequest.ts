import { exists, mapValues } from '../../runtime.ts';
export interface CreateCosmAttestationAnchorRequest {
  chainSignature: string;
}

export function CreateCosmAttestationAnchorRequestFromJSON(json: any): CreateCosmAttestationAnchorRequest {
  return CreateCosmAttestationAnchorRequestFromJSONTyped(json, false);
}

export function CreateCosmAttestationAnchorRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmAttestationAnchorRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chainSignature': json['chainSignature'],
  };
}

export function CreateCosmAttestationAnchorRequestToJSON(value?: CreateCosmAttestationAnchorRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chainSignature': value.chainSignature,
  };
}

