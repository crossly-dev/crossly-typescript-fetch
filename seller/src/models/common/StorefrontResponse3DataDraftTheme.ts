import { exists, mapValues } from '../../runtime.ts';
import {
  StorefrontResponse3DataDraftThemeColors,
  StorefrontResponse3DataDraftThemeColorsFromJSON,
  StorefrontResponse3DataDraftThemeColorsFromJSONTyped,
  StorefrontResponse3DataDraftThemeColorsToJSON,
} from './StorefrontResponse3DataDraftThemeColors.ts';
import {
  StorefrontResponse3DataDraftThemeFonts,
  StorefrontResponse3DataDraftThemeFontsFromJSON,
  StorefrontResponse3DataDraftThemeFontsFromJSONTyped,
  StorefrontResponse3DataDraftThemeFontsToJSON,
} from './StorefrontResponse3DataDraftThemeFonts.ts';
import {
  StorefrontResponse3DataDraftThemeProductCard,
  StorefrontResponse3DataDraftThemeProductCardFromJSON,
  StorefrontResponse3DataDraftThemeProductCardFromJSONTyped,
  StorefrontResponse3DataDraftThemeProductCardToJSON,
} from './StorefrontResponse3DataDraftThemeProductCard.ts';
import {
  StorefrontResponse3DataDraftThemeRadius,
  StorefrontResponse3DataDraftThemeRadiusFromJSON,
  StorefrontResponse3DataDraftThemeRadiusFromJSONTyped,
  StorefrontResponse3DataDraftThemeRadiusToJSON,
} from './StorefrontResponse3DataDraftThemeRadius.ts';

export interface StorefrontResponse3DataDraftTheme {
  /**
   * The preset it started from (SITE_THEME_PRESETS), informational.
   */
  preset: string;
  colors: StorefrontResponse3DataDraftThemeColors;
  fonts: StorefrontResponse3DataDraftThemeFonts;
  /**
   * Base text size, px (14..18).
   */
  baseSize: number;
  radius: StorefrontResponse3DataDraftThemeRadius;
  buttonStyle: StorefrontResponse3DataDraftThemeButtonStyleEnum;
  /**
   * Vertical rhythm between sections.
   */
  density: StorefrontResponse3DataDraftThemeDensityEnum;
  productCard: StorefrontResponse3DataDraftThemeProductCard;
  /**
   * Scoped to the site root by the renderer; sanitized server-side (no
   */
  customCss: string;
}

export enum StorefrontResponse3DataDraftThemeButtonStyleEnum {
  Solid = 'solid',
  Outline = 'outline',
  Pill = 'pill',
  Soft = 'soft',
  Underline = 'underline'
}/**
*/
export enum StorefrontResponse3DataDraftThemeDensityEnum {
  Compact = 'compact',
  Comfortable = 'comfortable',
  Airy = 'airy'
}

export function StorefrontResponse3DataDraftThemeFromJSON(json: any): StorefrontResponse3DataDraftTheme {
  return StorefrontResponse3DataDraftThemeFromJSONTyped(json, false);
}

export function StorefrontResponse3DataDraftThemeFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse3DataDraftTheme {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'preset': json['preset'],
    'colors': StorefrontResponse3DataDraftThemeColorsFromJSON(json['colors']),
    'fonts': StorefrontResponse3DataDraftThemeFontsFromJSON(json['fonts']),
    'baseSize': json['baseSize'],
    'radius': StorefrontResponse3DataDraftThemeRadiusFromJSON(json['radius']),
    'buttonStyle': json['buttonStyle'],
    'density': json['density'],
    'productCard': StorefrontResponse3DataDraftThemeProductCardFromJSON(json['productCard']),
    'customCss': json['customCss'],
  };
}

export function StorefrontResponse3DataDraftThemeToJSON(value?: StorefrontResponse3DataDraftTheme | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'preset': value.preset,
    'colors': StorefrontResponse3DataDraftThemeColorsToJSON(value.colors),
    'fonts': StorefrontResponse3DataDraftThemeFontsToJSON(value.fonts),
    'baseSize': value.baseSize,
    'radius': StorefrontResponse3DataDraftThemeRadiusToJSON(value.radius),
    'buttonStyle': value.buttonStyle,
    'density': value.density,
    'productCard': StorefrontResponse3DataDraftThemeProductCardToJSON(value.productCard),
    'customCss': value.customCss,
  };
}

