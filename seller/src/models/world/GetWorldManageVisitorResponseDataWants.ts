import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldManageVisitorResponseDataWants {
  itemId: string;
  title?: string | null;
  wants: number;
}

export function GetWorldManageVisitorResponseDataWantsFromJSON(json: any): GetWorldManageVisitorResponseDataWants {
  return GetWorldManageVisitorResponseDataWantsFromJSONTyped(json, false);
}

export function GetWorldManageVisitorResponseDataWantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageVisitorResponseDataWants {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemId': json['itemId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'wants': json['wants'],
  };
}

export function GetWorldManageVisitorResponseDataWantsToJSON(value?: GetWorldManageVisitorResponseDataWants | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemId': value.itemId,
    'title': value.title,
    'wants': value.wants,
  };
}

