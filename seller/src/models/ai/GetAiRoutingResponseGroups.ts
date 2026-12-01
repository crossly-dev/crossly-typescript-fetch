import { exists, mapValues } from '../../runtime.ts';
export interface GetAiRoutingResponseGroups {
  id: GetAiRoutingResponseGroupsIdEnum;
  label: string;
  scopes: Array<{ [key: string]: any; }>;
}

export enum GetAiRoutingResponseGroupsIdEnum {
  Listing = 'listing',
  Photo = 'photo',
  Magic = 'magic',
  Support = 'support',
  Workflows = 'workflows',
  Images = 'images',
  Creator = 'creator',
  Marketing = 'marketing'
}

export function GetAiRoutingResponseGroupsFromJSON(json: any): GetAiRoutingResponseGroups {
  return GetAiRoutingResponseGroupsFromJSONTyped(json, false);
}

export function GetAiRoutingResponseGroupsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAiRoutingResponseGroups {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'scopes': json['scopes'],
  };
}

export function GetAiRoutingResponseGroupsToJSON(value?: GetAiRoutingResponseGroups | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'scopes': value.scopes,
  };
}

