import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldOutfitApplyResponseDataSkipped,
  CreateWorldOutfitApplyResponseDataSkippedFromJSON,
  CreateWorldOutfitApplyResponseDataSkippedFromJSONTyped,
  CreateWorldOutfitApplyResponseDataSkippedToJSON,
} from './CreateWorldOutfitApplyResponseDataSkipped.ts';
import {
  ListWorldOutfitsItemAppearance,
  ListWorldOutfitsItemAppearanceFromJSON,
  ListWorldOutfitsItemAppearanceFromJSONTyped,
  ListWorldOutfitsItemAppearanceToJSON,
} from './ListWorldOutfitsItemAppearance.ts';

export interface CreateWorldOutfitApplyResponseData {
  appearance: ListWorldOutfitsItemAppearance;
  /**
   * Labels put on.
   */
  applied: Array<string>;
  /**
   * Labels not put on, and why ("you no longer own it").
   */
  skipped: Array<CreateWorldOutfitApplyResponseDataSkipped>;
  /**
   * Slots emptied because the preset had nothing there.
   */
  cleared: Array<string>;
}

export function CreateWorldOutfitApplyResponseDataFromJSON(json: any): CreateWorldOutfitApplyResponseData {
  return CreateWorldOutfitApplyResponseDataFromJSONTyped(json, false);
}

export function CreateWorldOutfitApplyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldOutfitApplyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'appearance': ListWorldOutfitsItemAppearanceFromJSON(json['appearance']),
    'applied': json['applied'],
    'skipped': ((json['skipped'] as Array<any>).map(CreateWorldOutfitApplyResponseDataSkippedFromJSON)),
    'cleared': json['cleared'],
  };
}

export function CreateWorldOutfitApplyResponseDataToJSON(value?: CreateWorldOutfitApplyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'appearance': ListWorldOutfitsItemAppearanceToJSON(value.appearance),
    'applied': value.applied,
    'skipped': ((value.skipped as Array<any>).map(CreateWorldOutfitApplyResponseDataSkippedToJSON)),
    'cleared': value.cleared,
  };
}

