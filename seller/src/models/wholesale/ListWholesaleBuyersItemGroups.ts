import { exists, mapValues } from '../../runtime.ts';
export interface ListWholesaleBuyersItemGroups {
  groupId: string;
  name: string;
}

export function ListWholesaleBuyersItemGroupsFromJSON(json: any): ListWholesaleBuyersItemGroups {
  return ListWholesaleBuyersItemGroupsFromJSONTyped(json, false);
}

export function ListWholesaleBuyersItemGroupsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleBuyersItemGroups {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'groupId': json['groupId'],
    'name': json['name'],
  };
}

export function ListWholesaleBuyersItemGroupsToJSON(value?: ListWholesaleBuyersItemGroups | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'groupId': value.groupId,
    'name': value.name,
  };
}

