import { exists, mapValues } from '../../runtime.ts';
export interface CreateShowroomRequest {
  name: string;
  autoIncludeInventory?: boolean;
  theme?: string | null;
}

export function CreateShowroomRequestFromJSON(json: any): CreateShowroomRequest {
  return CreateShowroomRequestFromJSONTyped(json, false);
}

export function CreateShowroomRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateShowroomRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'autoIncludeInventory': !exists(json, 'autoIncludeInventory') ? undefined : json['autoIncludeInventory'],
    'theme': !exists(json, 'theme') ? undefined : json['theme'],
  };
}

export function CreateShowroomRequestToJSON(value?: CreateShowroomRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'autoIncludeInventory': value.autoIncludeInventory,
    'theme': value.theme,
  };
}

