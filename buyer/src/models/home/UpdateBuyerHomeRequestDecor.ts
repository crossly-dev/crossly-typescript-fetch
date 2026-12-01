import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBuyerHomeRequestDecor {
  wall?: string | null;
  floor?: string | null;
  mood?: string | null;
}

export function UpdateBuyerHomeRequestDecorFromJSON(json: any): UpdateBuyerHomeRequestDecor {
  return UpdateBuyerHomeRequestDecorFromJSONTyped(json, false);
}

export function UpdateBuyerHomeRequestDecorFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerHomeRequestDecor {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'wall': !exists(json, 'wall') ? undefined : json['wall'],
    'floor': !exists(json, 'floor') ? undefined : json['floor'],
    'mood': !exists(json, 'mood') ? undefined : json['mood'],
  };
}

export function UpdateBuyerHomeRequestDecorToJSON(value?: UpdateBuyerHomeRequestDecor | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'wall': value.wall,
    'floor': value.floor,
    'mood': value.mood,
  };
}

