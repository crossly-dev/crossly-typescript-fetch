import { exists, mapValues } from '../../runtime.ts';
export interface GetCosmAttestationProofResponseData {
  included: boolean;
  reason: string;
}

export function GetCosmAttestationProofResponseDataFromJSON(json: any): GetCosmAttestationProofResponseData {
  return GetCosmAttestationProofResponseDataFromJSONTyped(json, false);
}

export function GetCosmAttestationProofResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmAttestationProofResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'included': json['included'],
    'reason': json['reason'],
  };
}

export function GetCosmAttestationProofResponseDataToJSON(value?: GetCosmAttestationProofResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'included': value.included,
    'reason': value.reason,
  };
}

