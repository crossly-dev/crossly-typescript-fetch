import { exists, mapValues } from '../../runtime.ts';
export interface UpdateStorefrontRequestTheme {
  primaryColor?: string;
  accentColor?: string;
  backgroundColor?: string;
  textColor?: string;
  font?: UpdateStorefrontRequestThemeFontEnum;
  density?: UpdateStorefrontRequestThemeDensityEnum;
  buttonStyle?: UpdateStorefrontRequestThemeButtonStyleEnum;
}

export enum UpdateStorefrontRequestThemeFontEnum {
  System = 'system',
  Rounded = 'rounded',
  Display = 'display',
  Mono = 'mono',
  Serif = 'serif'
}/**
*/
export enum UpdateStorefrontRequestThemeDensityEnum {
  Compact = 'compact',
  Comfortable = 'comfortable',
  Spacious = 'spacious'
}/**
*/
export enum UpdateStorefrontRequestThemeButtonStyleEnum {
  Square = 'square',
  Pill = 'pill',
  Rounded = 'rounded'
}

export function UpdateStorefrontRequestThemeFromJSON(json: any): UpdateStorefrontRequestTheme {
  return UpdateStorefrontRequestThemeFromJSONTyped(json, false);
}

export function UpdateStorefrontRequestThemeFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontRequestTheme {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'primaryColor': !exists(json, 'primaryColor') ? undefined : json['primaryColor'],
    'accentColor': !exists(json, 'accentColor') ? undefined : json['accentColor'],
    'backgroundColor': !exists(json, 'backgroundColor') ? undefined : json['backgroundColor'],
    'textColor': !exists(json, 'textColor') ? undefined : json['textColor'],
    'font': !exists(json, 'font') ? undefined : json['font'],
    'density': !exists(json, 'density') ? undefined : json['density'],
    'buttonStyle': !exists(json, 'buttonStyle') ? undefined : json['buttonStyle'],
  };
}

export function UpdateStorefrontRequestThemeToJSON(value?: UpdateStorefrontRequestTheme | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'primaryColor': value.primaryColor,
    'accentColor': value.accentColor,
    'backgroundColor': value.backgroundColor,
    'textColor': value.textColor,
    'font': value.font,
    'density': value.density,
    'buttonStyle': value.buttonStyle,
  };
}

