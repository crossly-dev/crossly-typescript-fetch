import { exists, mapValues } from '../../runtime.ts';
export interface CreateAdOffsiteResumeResponseData {
  cleared: boolean;
}

export function CreateAdOffsiteResumeResponseDataFromJSON(json: any): CreateAdOffsiteResumeResponseData {
  return CreateAdOffsiteResumeResponseDataFromJSONTyped(json, false);
}

export function CreateAdOffsiteResumeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAdOffsiteResumeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cleared': json['cleared'],
  };
}

export function CreateAdOffsiteResumeResponseDataToJSON(value?: CreateAdOffsiteResumeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cleared': value.cleared,
  };
}

