import { exists, mapValues } from '../../runtime.ts';
/**
 * Wallpaper, flooring and theme decor (shared home-decor.ts); empty = the free look.
 */
export interface BuyerHomeResponseDataDecor {
  wall?: string | null;
  floor?: string | null;
  /**
   * A home_theme value; `default` = the home's own free lighting choice.
   */
  mood?: string | null;
  /**
   * A home_view value (home-views.ts): what is across the way from the window.
   */
  view?: string | null;
}

export function BuyerHomeResponseDataDecorFromJSON(json: any): BuyerHomeResponseDataDecor {
  return BuyerHomeResponseDataDecorFromJSONTyped(json, false);
}

export function BuyerHomeResponseDataDecorFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataDecor {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'wall': !exists(json, 'wall') ? undefined : json['wall'],
    'floor': !exists(json, 'floor') ? undefined : json['floor'],
    'mood': !exists(json, 'mood') ? undefined : json['mood'],
    'view': !exists(json, 'view') ? undefined : json['view'],
  };
}

export function BuyerHomeResponseDataDecorToJSON(value?: BuyerHomeResponseDataDecor | null): any {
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
    'view': value.view,
  };
}

