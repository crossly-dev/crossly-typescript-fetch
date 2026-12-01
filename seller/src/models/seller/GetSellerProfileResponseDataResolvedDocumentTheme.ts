import { exists, mapValues } from '../../runtime.ts';
export interface GetSellerProfileResponseDataResolvedDocumentTheme {
  /**
   * The preset it started from (SITE_THEME_PRESETS), informational.
   */
  preset: string;
  colors: { [key: string]: any; };
  fonts: { [key: string]: any; };
  radius: { [key: string]: any; };
  buttonStyle: GetSellerProfileResponseDataResolvedDocumentThemeButtonStyleEnum;
  /**
   * Vertical rhythm between sections.
   */
  density: GetSellerProfileResponseDataResolvedDocumentThemeDensityEnum;
  mode: GetSellerProfileResponseDataResolvedDocumentThemeModeEnum;
  cardStyle: GetSellerProfileResponseDataResolvedDocumentThemeCardStyleEnum;
}

export enum GetSellerProfileResponseDataResolvedDocumentThemeButtonStyleEnum {
  Solid = 'solid',
  Outline = 'outline',
  Pill = 'pill',
  Soft = 'soft',
  Underline = 'underline'
}/**
*/
export enum GetSellerProfileResponseDataResolvedDocumentThemeDensityEnum {
  Compact = 'compact',
  Comfortable = 'comfortable',
  Airy = 'airy'
}/**
*/
export enum GetSellerProfileResponseDataResolvedDocumentThemeModeEnum {
  Auto = 'auto',
  Light = 'light',
  Dark = 'dark'
}/**
*/
export enum GetSellerProfileResponseDataResolvedDocumentThemeCardStyleEnum {
  Solid = 'solid',
  Outline = 'outline',
  Glass = 'glass',
  Elevated = 'elevated'
}

export function GetSellerProfileResponseDataResolvedDocumentThemeFromJSON(json: any): GetSellerProfileResponseDataResolvedDocumentTheme {
  return GetSellerProfileResponseDataResolvedDocumentThemeFromJSONTyped(json, false);
}

export function GetSellerProfileResponseDataResolvedDocumentThemeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataResolvedDocumentTheme {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'preset': json['preset'],
    'colors': json['colors'],
    'fonts': json['fonts'],
    'radius': json['radius'],
    'buttonStyle': json['buttonStyle'],
    'density': json['density'],
    'mode': json['mode'],
    'cardStyle': json['cardStyle'],
  };
}

export function GetSellerProfileResponseDataResolvedDocumentThemeToJSON(value?: GetSellerProfileResponseDataResolvedDocumentTheme | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'preset': value.preset,
    'colors': value.colors,
    'fonts': value.fonts,
    'radius': value.radius,
    'buttonStyle': value.buttonStyle,
    'density': value.density,
    'mode': value.mode,
    'cardStyle': value.cardStyle,
  };
}

