import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldConventionCheckInResponse {
  checkedInAt: string;
  already: boolean;
}

export function CreateWorldConventionCheckInResponseFromJSON(json: any): CreateWorldConventionCheckInResponse {
  return CreateWorldConventionCheckInResponseFromJSONTyped(json, false);
}

export function CreateWorldConventionCheckInResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionCheckInResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'checkedInAt': json['checkedInAt'],
    'already': json['already'],
  };
}

export function CreateWorldConventionCheckInResponseToJSON(value?: CreateWorldConventionCheckInResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'checkedInAt': value.checkedInAt,
    'already': value.already,
  };
}

