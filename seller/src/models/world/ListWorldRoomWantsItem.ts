import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldRoomWantsItem {
  itemId: string;
  wants: number;
}

export function ListWorldRoomWantsItemFromJSON(json: any): ListWorldRoomWantsItem {
  return ListWorldRoomWantsItemFromJSONTyped(json, false);
}

export function ListWorldRoomWantsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldRoomWantsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemId': json['itemId'],
    'wants': json['wants'],
  };
}

export function ListWorldRoomWantsItemToJSON(value?: ListWorldRoomWantsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemId': value.itemId,
    'wants': value.wants,
  };
}

