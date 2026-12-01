import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldAvatarLookResponseDataLookLook,
  GetWorldAvatarLookResponseDataLookLookFromJSON,
  GetWorldAvatarLookResponseDataLookLookFromJSONTyped,
  GetWorldAvatarLookResponseDataLookLookToJSON,
} from './GetWorldAvatarLookResponseDataLookLook.ts';
import {
  ListWorldOutfitsItemAppearance,
  ListWorldOutfitsItemAppearanceFromJSON,
  ListWorldOutfitsItemAppearanceFromJSONTyped,
  ListWorldOutfitsItemAppearanceToJSON,
} from './ListWorldOutfitsItemAppearance.ts';

export interface UpdateWorldAvatarLookResponseDataLook {
  look?: GetWorldAvatarLookResponseDataLookLook | null;
  appearance: ListWorldOutfitsItemAppearance;
}

export function UpdateWorldAvatarLookResponseDataLookFromJSON(json: any): UpdateWorldAvatarLookResponseDataLook {
  return UpdateWorldAvatarLookResponseDataLookFromJSONTyped(json, false);
}

export function UpdateWorldAvatarLookResponseDataLookFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAvatarLookResponseDataLook {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'look': !exists(json, 'look') ? undefined : GetWorldAvatarLookResponseDataLookLookFromJSON(json['look']),
    'appearance': ListWorldOutfitsItemAppearanceFromJSON(json['appearance']),
  };
}

export function UpdateWorldAvatarLookResponseDataLookToJSON(value?: UpdateWorldAvatarLookResponseDataLook | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'look': GetWorldAvatarLookResponseDataLookLookToJSON(value.look),
    'appearance': ListWorldOutfitsItemAppearanceToJSON(value.appearance),
  };
}

