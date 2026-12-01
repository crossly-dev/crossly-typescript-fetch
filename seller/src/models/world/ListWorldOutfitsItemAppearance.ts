import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldOutfitsItemAppearanceOutfit,
  ListWorldOutfitsItemAppearanceOutfitFromJSON,
  ListWorldOutfitsItemAppearanceOutfitFromJSONTyped,
  ListWorldOutfitsItemAppearanceOutfitToJSON,
} from './ListWorldOutfitsItemAppearanceOutfit.ts';

/**
 * The look to put on your character (the client stores it, as the creator does).
 */
export interface ListWorldOutfitsItemAppearance {
  skin: string;
  hair: string;
  hairColour: string;
  eyes: string;
  build: string;
  /**
   * Face presets (BROW_STYLES, MOUTH_RESTS). Optional: a look saved before they existed is the defaults.
   */
  brows?: string | null;
  mouth?: string | null;
  /**
   * A body shape (BODY_SHAPES). Optional, like the face presets.
   */
  shape?: string | null;
  outfit?: ListWorldOutfitsItemAppearanceOutfit | null;
}

export function ListWorldOutfitsItemAppearanceFromJSON(json: any): ListWorldOutfitsItemAppearance {
  return ListWorldOutfitsItemAppearanceFromJSONTyped(json, false);
}

export function ListWorldOutfitsItemAppearanceFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldOutfitsItemAppearance {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'skin': json['skin'],
    'hair': json['hair'],
    'hairColour': json['hairColour'],
    'eyes': json['eyes'],
    'build': json['build'],
    'brows': !exists(json, 'brows') ? undefined : json['brows'],
    'mouth': !exists(json, 'mouth') ? undefined : json['mouth'],
    'shape': !exists(json, 'shape') ? undefined : json['shape'],
    'outfit': !exists(json, 'outfit') ? undefined : ListWorldOutfitsItemAppearanceOutfitFromJSON(json['outfit']),
  };
}

export function ListWorldOutfitsItemAppearanceToJSON(value?: ListWorldOutfitsItemAppearance | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'skin': value.skin,
    'hair': value.hair,
    'hairColour': value.hairColour,
    'eyes': value.eyes,
    'build': value.build,
    'brows': value.brows,
    'mouth': value.mouth,
    'shape': value.shape,
    'outfit': ListWorldOutfitsItemAppearanceOutfitToJSON(value.outfit),
  };
}

