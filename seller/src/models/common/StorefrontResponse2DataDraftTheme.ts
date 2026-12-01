import { exists, mapValues } from '../../runtime.ts';
export interface StorefrontResponse2DataDraftTheme {
  /**
   * The preset it started from (SITE_THEME_PRESETS), informational.
   */
  preset: string;
  colors: { [key: string]: any; };
  fonts: { [key: string]: any; };
  /**
   * Base text size, px (14..18).
   */
  baseSize: number;
  radius: { [key: string]: any; };
  buttonStyle: StorefrontResponse2DataDraftThemeButtonStyleEnum;
  /**
   * Vertical rhythm between sections.
   */
  density: StorefrontResponse2DataDraftThemeDensityEnum;
  productCard: { [key: string]: any; };
  /**
   * Scoped to the site root by the renderer; sanitized server-side (no
   */
  customCss: string;
}

export enum StorefrontResponse2DataDraftThemeButtonStyleEnum {
  Solid = 'solid',
  Outline = 'outline',
  Pill = 'pill',
  Soft = 'soft',
  Underline = 'underline'
}/**
*/
export enum StorefrontResponse2DataDraftThemeDensityEnum {
  Compact = 'compact',
  Comfortable = 'comfortable',
  Airy = 'airy'
}

export function StorefrontResponse2DataDraftThemeFromJSON(json: any): StorefrontResponse2DataDraftTheme {
  return StorefrontResponse2DataDraftThemeFromJSONTyped(json, false);
}

export function StorefrontResponse2DataDraftThemeFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse2DataDraftTheme {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'preset': json['preset'],
    'colors': json['colors'],
    'fonts': json['fonts'],
    'baseSize': json['baseSize'],
    'radius': json['radius'],
    'buttonStyle': json['buttonStyle'],
    'density': json['density'],
    'productCard': json['productCard'],
    'customCss': json['customCss'],
  };
}

export function StorefrontResponse2DataDraftThemeToJSON(value?: StorefrontResponse2DataDraftTheme | null): any {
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
    'baseSize': value.baseSize,
    'radius': value.radius,
    'buttonStyle': value.buttonStyle,
    'density': value.density,
    'productCard': value.productCard,
    'customCss': value.customCss,
  };
}

