import { exists, mapValues } from '../../runtime.ts';
export interface GetIntegrationLinearResponseConnectionProject {
  id: string;
  name?: string | null;
}

export function GetIntegrationLinearResponseConnectionProjectFromJSON(json: any): GetIntegrationLinearResponseConnectionProject {
  return GetIntegrationLinearResponseConnectionProjectFromJSONTyped(json, false);
}

export function GetIntegrationLinearResponseConnectionProjectFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationLinearResponseConnectionProject {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': !exists(json, 'name') ? undefined : json['name'],
  };
}

export function GetIntegrationLinearResponseConnectionProjectToJSON(value?: GetIntegrationLinearResponseConnectionProject | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
  };
}

