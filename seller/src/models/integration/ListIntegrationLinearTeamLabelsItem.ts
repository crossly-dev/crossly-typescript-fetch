import { exists, mapValues } from '../../runtime.ts';
export interface ListIntegrationLinearTeamLabelsItem {
  id: string;
  name: string;
  color?: string | null;
}

export function ListIntegrationLinearTeamLabelsItemFromJSON(json: any): ListIntegrationLinearTeamLabelsItem {
  return ListIntegrationLinearTeamLabelsItemFromJSONTyped(json, false);
}

export function ListIntegrationLinearTeamLabelsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationLinearTeamLabelsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'color': !exists(json, 'color') ? undefined : json['color'],
  };
}

export function ListIntegrationLinearTeamLabelsItemToJSON(value?: ListIntegrationLinearTeamLabelsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'color': value.color,
  };
}

