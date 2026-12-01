import { exists, mapValues } from '../../runtime.ts';
export interface CreateCosmAttestationAnchorResponseData {
  recorded: boolean;
}

export function CreateCosmAttestationAnchorResponseDataFromJSON(json: any): CreateCosmAttestationAnchorResponseData {
  return CreateCosmAttestationAnchorResponseDataFromJSONTyped(json, false);
}

export function CreateCosmAttestationAnchorResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmAttestationAnchorResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'recorded': json['recorded'],
  };
}

export function CreateCosmAttestationAnchorResponseDataToJSON(value?: CreateCosmAttestationAnchorResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'recorded': value.recorded,
  };
}

