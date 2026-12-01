import { exists, mapValues } from '../../runtime.ts';
export interface DeleteWorldExperienceRequest {
  confirmName: string;
}

export function DeleteWorldExperienceRequestFromJSON(json: any): DeleteWorldExperienceRequest {
  return DeleteWorldExperienceRequestFromJSONTyped(json, false);
}

export function DeleteWorldExperienceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperienceRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'confirmName': json['confirmName'],
  };
}

export function DeleteWorldExperienceRequestToJSON(value?: DeleteWorldExperienceRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'confirmName': value.confirmName,
  };
}

