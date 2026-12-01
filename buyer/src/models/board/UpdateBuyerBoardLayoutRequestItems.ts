import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBuyerBoardLayoutRequestItems {
  platformListingId: string;
  x: number;
  y: number;
  w: number;
  z: number;
  note?: string;
}

export function UpdateBuyerBoardLayoutRequestItemsFromJSON(json: any): UpdateBuyerBoardLayoutRequestItems {
  return UpdateBuyerBoardLayoutRequestItemsFromJSONTyped(json, false);
}

export function UpdateBuyerBoardLayoutRequestItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerBoardLayoutRequestItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'x': json['x'],
    'y': json['y'],
    'w': json['w'],
    'z': json['z'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function UpdateBuyerBoardLayoutRequestItemsToJSON(value?: UpdateBuyerBoardLayoutRequestItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'x': value.x,
    'y': value.y,
    'w': value.w,
    'z': value.z,
    'note': value.note,
  };
}

