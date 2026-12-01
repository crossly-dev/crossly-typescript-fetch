import { exists, mapValues } from '../../runtime.ts';
export interface GetIntegrationLinearResponseConnectionTeam {
  id: string;
  name?: string | null;
  key?: string | null;
}

export function GetIntegrationLinearResponseConnectionTeamFromJSON(json: any): GetIntegrationLinearResponseConnectionTeam {
  return GetIntegrationLinearResponseConnectionTeamFromJSONTyped(json, false);
}

export function GetIntegrationLinearResponseConnectionTeamFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationLinearResponseConnectionTeam {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'key': !exists(json, 'key') ? undefined : json['key'],
  };
}

export function GetIntegrationLinearResponseConnectionTeamToJSON(value?: GetIntegrationLinearResponseConnectionTeam | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'key': value.key,
  };
}

