import { exists, mapValues } from '../../runtime.ts';
export interface ListAppsItemCapabilities {
  id: string;
  label: string;
  description: string;
}

export function ListAppsItemCapabilitiesFromJSON(json: any): ListAppsItemCapabilities {
  return ListAppsItemCapabilitiesFromJSONTyped(json, false);
}

export function ListAppsItemCapabilitiesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAppsItemCapabilities {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'description': json['description'],
  };
}

export function ListAppsItemCapabilitiesToJSON(value?: ListAppsItemCapabilities | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'description': value.description,
  };
}

