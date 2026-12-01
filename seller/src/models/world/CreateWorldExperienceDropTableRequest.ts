import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceDropTableRequest {
  name: string;
  entries: Array<{ [key: string]: any; }>;
}

export function CreateWorldExperienceDropTableRequestFromJSON(json: any): CreateWorldExperienceDropTableRequest {
  return CreateWorldExperienceDropTableRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceDropTableRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceDropTableRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'entries': json['entries'],
  };
}

export function CreateWorldExperienceDropTableRequestToJSON(value?: CreateWorldExperienceDropTableRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'entries': value.entries,
  };
}

