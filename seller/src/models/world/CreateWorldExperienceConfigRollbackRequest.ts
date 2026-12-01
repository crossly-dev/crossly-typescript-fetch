import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceConfigRollbackRequest {
  version: number;
}

export function CreateWorldExperienceConfigRollbackRequestFromJSON(json: any): CreateWorldExperienceConfigRollbackRequest {
  return CreateWorldExperienceConfigRollbackRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceConfigRollbackRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceConfigRollbackRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
  };
}

export function CreateWorldExperienceConfigRollbackRequestToJSON(value?: CreateWorldExperienceConfigRollbackRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
  };
}

