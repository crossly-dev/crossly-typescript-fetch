import { exists, mapValues } from '../../runtime.ts';
import {
  GetCosmAttestationProofResponseData,
  GetCosmAttestationProofResponseDataFromJSON,
  GetCosmAttestationProofResponseDataFromJSONTyped,
  GetCosmAttestationProofResponseDataToJSON,
} from './GetCosmAttestationProofResponseData.ts';

export interface GetCosmAttestationProofResponse {
  data: GetCosmAttestationProofResponseData;
}

export function GetCosmAttestationProofResponseFromJSON(json: any): GetCosmAttestationProofResponse {
  return GetCosmAttestationProofResponseFromJSONTyped(json, false);
}

export function GetCosmAttestationProofResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmAttestationProofResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCosmAttestationProofResponseDataFromJSON(json['data']),
  };
}

export function GetCosmAttestationProofResponseToJSON(value?: GetCosmAttestationProofResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCosmAttestationProofResponseDataToJSON(value.data),
  };
}

