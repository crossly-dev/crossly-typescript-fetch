import { exists, mapValues } from '../../runtime.ts';
export interface GetBrandingEventResponseDataOneOfGroups {
  group: GetBrandingEventResponseDataOneOfGroupsGroupEnum;
  events: Array<{ [key: string]: any; }>;
}

export enum GetBrandingEventResponseDataOneOfGroupsGroupEnum {
  Today = 'today',
  ThisWeek = 'this_week',
  Later = 'later'
}

export function GetBrandingEventResponseDataOneOfGroupsFromJSON(json: any): GetBrandingEventResponseDataOneOfGroups {
  return GetBrandingEventResponseDataOneOfGroupsFromJSONTyped(json, false);
}

export function GetBrandingEventResponseDataOneOfGroupsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingEventResponseDataOneOfGroups {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'group': json['group'],
    'events': json['events'],
  };
}

export function GetBrandingEventResponseDataOneOfGroupsToJSON(value?: GetBrandingEventResponseDataOneOfGroups | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'group': value.group,
    'events': value.events,
  };
}

