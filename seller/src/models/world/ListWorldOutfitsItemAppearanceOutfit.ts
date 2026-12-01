import { exists, mapValues } from '../../runtime.ts';
/**
 * The basic outfit (basic-wardrobe.ts): what this person wears in every
 * slot nothing they own fills. Absent means never chosen -- the client
 * seeds one (`outfitFor`) and keeps it, so nobody stands bare and a crowd
 * of newcomers is not one outfit repeated.
 */
export interface ListWorldOutfitsItemAppearanceOutfit {
  top: string;
  outer?: string | null;
  bottom: string;
  shoes: string;
  hat: string;
}

export function ListWorldOutfitsItemAppearanceOutfitFromJSON(json: any): ListWorldOutfitsItemAppearanceOutfit {
  return ListWorldOutfitsItemAppearanceOutfitFromJSONTyped(json, false);
}

export function ListWorldOutfitsItemAppearanceOutfitFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldOutfitsItemAppearanceOutfit {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'top': json['top'],
    'outer': !exists(json, 'outer') ? undefined : json['outer'],
    'bottom': json['bottom'],
    'shoes': json['shoes'],
    'hat': json['hat'],
  };
}

export function ListWorldOutfitsItemAppearanceOutfitToJSON(value?: ListWorldOutfitsItemAppearanceOutfit | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'top': value.top,
    'outer': value.outer,
    'bottom': value.bottom,
    'shoes': value.shoes,
    'hat': value.hat,
  };
}

