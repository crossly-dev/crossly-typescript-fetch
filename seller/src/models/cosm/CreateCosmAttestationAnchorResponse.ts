import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCosmAttestationAnchorResponseData,
  CreateCosmAttestationAnchorResponseDataFromJSON,
  CreateCosmAttestationAnchorResponseDataFromJSONTyped,
  CreateCosmAttestationAnchorResponseDataToJSON,
} from './CreateCosmAttestationAnchorResponseData.ts';

export interface CreateCosmAttestationAnchorResponse {
  data: CreateCosmAttestationAnchorResponseData;
}

export function CreateCosmAttestationAnchorResponseFromJSON(json: any): CreateCosmAttestationAnchorResponse {
  return CreateCosmAttestationAnchorResponseFromJSONTyped(json, false);
}

export function CreateCosmAttestationAnchorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmAttestationAnchorResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCosmAttestationAnchorResponseDataFromJSON(json['data']),
  };
}

export function CreateCosmAttestationAnchorResponseToJSON(value?: CreateCosmAttestationAnchorResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCosmAttestationAnchorResponseDataToJSON(value.data),
  };
}

