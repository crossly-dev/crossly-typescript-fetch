import { exists, mapValues } from '../../runtime.ts';
export interface IntegrationNotionResponseDataWorkspace {
  id?: string | null;
  name?: string | null;
  icon?: string | null;
}

export function IntegrationNotionResponseDataWorkspaceFromJSON(json: any): IntegrationNotionResponseDataWorkspace {
  return IntegrationNotionResponseDataWorkspaceFromJSONTyped(json, false);
}

export function IntegrationNotionResponseDataWorkspaceFromJSONTyped(json: any, ignoreDiscriminator: boolean): IntegrationNotionResponseDataWorkspace {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': !exists(json, 'id') ? undefined : json['id'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'icon': !exists(json, 'icon') ? undefined : json['icon'],
  };
}

export function IntegrationNotionResponseDataWorkspaceToJSON(value?: IntegrationNotionResponseDataWorkspace | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'icon': value.icon,
  };
}

