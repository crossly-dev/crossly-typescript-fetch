import { exists, mapValues } from '../../runtime.ts';
import {
  StorefrontResponse3DataDraftThemeColors,
  StorefrontResponse3DataDraftThemeColorsFromJSON,
  StorefrontResponse3DataDraftThemeColorsFromJSONTyped,
  StorefrontResponse3DataDraftThemeColorsToJSON,
} from '../common/StorefrontResponse3DataDraftThemeColors.ts';
import {
  StorefrontResponse3DataDraftThemeFonts,
  StorefrontResponse3DataDraftThemeFontsFromJSON,
  StorefrontResponse3DataDraftThemeFontsFromJSONTyped,
  StorefrontResponse3DataDraftThemeFontsToJSON,
} from '../common/StorefrontResponse3DataDraftThemeFonts.ts';
import {
  StorefrontResponse3DataDraftThemeRadius,
  StorefrontResponse3DataDraftThemeRadiusFromJSON,
  StorefrontResponse3DataDraftThemeRadiusFromJSONTyped,
  StorefrontResponse3DataDraftThemeRadiusToJSON,
} from '../common/StorefrontResponse3DataDraftThemeRadius.ts';

export interface GetProfileResponseDataDraftTheme {
  /**
   * The preset it started from (SITE_THEME_PRESETS), informational.
   */
  preset: string;
  colors: StorefrontResponse3DataDraftThemeColors;
  fonts: StorefrontResponse3DataDraftThemeFonts;
  radius: StorefrontResponse3DataDraftThemeRadius;
  buttonStyle: GetProfileResponseDataDraftThemeButtonStyleEnum;
  /**
   * Vertical rhythm between sections.
   */
  density: GetProfileResponseDataDraftThemeDensityEnum;
  mode: GetProfileResponseDataDraftThemeModeEnum;
  cardStyle: GetProfileResponseDataDraftThemeCardStyleEnum;
}

export enum GetProfileResponseDataDraftThemeButtonStyleEnum {
  Solid = 'solid',
  Outline = 'outline',
  Pill = 'pill',
  Soft = 'soft',
  Underline = 'underline'
}/**
*/
export enum GetProfileResponseDataDraftThemeDensityEnum {
  Compact = 'compact',
  Comfortable = 'comfortable',
  Airy = 'airy'
}/**
*/
export enum GetProfileResponseDataDraftThemeModeEnum {
  Auto = 'auto',
  Light = 'light',
  Dark = 'dark'
}/**
*/
export enum GetProfileResponseDataDraftThemeCardStyleEnum {
  Solid = 'solid',
  Outline = 'outline',
  Glass = 'glass',
  Elevated = 'elevated'
}

export function GetProfileResponseDataDraftThemeFromJSON(json: any): GetProfileResponseDataDraftTheme {
  return GetProfileResponseDataDraftThemeFromJSONTyped(json, false);
}

export function GetProfileResponseDataDraftThemeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileResponseDataDraftTheme {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'preset': json['preset'],
    'colors': StorefrontResponse3DataDraftThemeColorsFromJSON(json['colors']),
    'fonts': StorefrontResponse3DataDraftThemeFontsFromJSON(json['fonts']),
    'radius': StorefrontResponse3DataDraftThemeRadiusFromJSON(json['radius']),
    'buttonStyle': json['buttonStyle'],
    'density': json['density'],
    'mode': json['mode'],
    'cardStyle': json['cardStyle'],
  };
}

export function GetProfileResponseDataDraftThemeToJSON(value?: GetProfileResponseDataDraftTheme | null): any {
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
    'radius': StorefrontResponse3DataDraftThemeRadiusToJSON(value.radius),
    'buttonStyle': value.buttonStyle,
    'density': value.density,
    'mode': value.mode,
    'cardStyle': value.cardStyle,
  };
}

