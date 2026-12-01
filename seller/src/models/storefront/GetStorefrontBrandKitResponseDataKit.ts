import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontBrandKitResponseDataKitColors,
  GetStorefrontBrandKitResponseDataKitColorsFromJSON,
  GetStorefrontBrandKitResponseDataKitColorsFromJSONTyped,
  GetStorefrontBrandKitResponseDataKitColorsToJSON,
} from './GetStorefrontBrandKitResponseDataKitColors.ts';
import {
  GetStorefrontBrandKitResponseDataKitFonts,
  GetStorefrontBrandKitResponseDataKitFontsFromJSON,
  GetStorefrontBrandKitResponseDataKitFontsFromJSONTyped,
  GetStorefrontBrandKitResponseDataKitFontsToJSON,
} from './GetStorefrontBrandKitResponseDataKitFonts.ts';
import {
  GetStorefrontBrandKitResponseDataKitVoice,
  GetStorefrontBrandKitResponseDataKitVoiceFromJSON,
  GetStorefrontBrandKitResponseDataKitVoiceFromJSONTyped,
  GetStorefrontBrandKitResponseDataKitVoiceToJSON,
} from './GetStorefrontBrandKitResponseDataKitVoice.ts';

/**
 * What the seller saved ('{}' normalized = nothing set).
 */
export interface GetStorefrontBrandKitResponseDataKit {
  logoUrl?: string | null;
  markUrl?: string | null;
  colors: GetStorefrontBrandKitResponseDataKitColors;
  fonts: GetStorefrontBrandKitResponseDataKitFonts;
  voice: GetStorefrontBrandKitResponseDataKitVoice;
  packagingNote?: string | null;
}

export function GetStorefrontBrandKitResponseDataKitFromJSON(json: any): GetStorefrontBrandKitResponseDataKit {
  return GetStorefrontBrandKitResponseDataKitFromJSONTyped(json, false);
}

export function GetStorefrontBrandKitResponseDataKitFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontBrandKitResponseDataKit {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'logoUrl': !exists(json, 'logoUrl') ? undefined : json['logoUrl'],
    'markUrl': !exists(json, 'markUrl') ? undefined : json['markUrl'],
    'colors': GetStorefrontBrandKitResponseDataKitColorsFromJSON(json['colors']),
    'fonts': GetStorefrontBrandKitResponseDataKitFontsFromJSON(json['fonts']),
    'voice': GetStorefrontBrandKitResponseDataKitVoiceFromJSON(json['voice']),
    'packagingNote': !exists(json, 'packagingNote') ? undefined : json['packagingNote'],
  };
}

export function GetStorefrontBrandKitResponseDataKitToJSON(value?: GetStorefrontBrandKitResponseDataKit | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'logoUrl': value.logoUrl,
    'markUrl': value.markUrl,
    'colors': GetStorefrontBrandKitResponseDataKitColorsToJSON(value.colors),
    'fonts': GetStorefrontBrandKitResponseDataKitFontsToJSON(value.fonts),
    'voice': GetStorefrontBrandKitResponseDataKitVoiceToJSON(value.voice),
    'packagingNote': value.packagingNote,
  };
}

