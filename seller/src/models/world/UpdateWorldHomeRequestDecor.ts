import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldHomeRequestDecor {
  wall?: string | null;
  floor?: string | null;
  mood?: string | null;
}

export function UpdateWorldHomeRequestDecorFromJSON(json: any): UpdateWorldHomeRequestDecor {
  return UpdateWorldHomeRequestDecorFromJSONTyped(json, false);
}

export function UpdateWorldHomeRequestDecorFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldHomeRequestDecor {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'wall': !exists(json, 'wall') ? undefined : json['wall'],
    'floor': !exists(json, 'floor') ? undefined : json['floor'],
    'mood': !exists(json, 'mood') ? undefined : json['mood'],
  };
}

export function UpdateWorldHomeRequestDecorToJSON(value?: UpdateWorldHomeRequestDecor | null): any {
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

