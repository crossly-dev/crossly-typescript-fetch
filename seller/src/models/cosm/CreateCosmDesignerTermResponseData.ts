import { exists, mapValues } from '../../runtime.ts';
export interface CreateCosmDesignerTermResponseData {
  policyId: string;
  version: number;
}

export function CreateCosmDesignerTermResponseDataFromJSON(json: any): CreateCosmDesignerTermResponseData {
  return CreateCosmDesignerTermResponseDataFromJSONTyped(json, false);
}

export function CreateCosmDesignerTermResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerTermResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'policyId': json['policyId'],
    'version': json['version'],
  };
}

export function CreateCosmDesignerTermResponseDataToJSON(value?: CreateCosmDesignerTermResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'policyId': value.policyId,
    'version': value.version,
  };
}

