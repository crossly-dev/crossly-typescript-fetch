import { exists, mapValues } from '../../runtime.ts';
export interface GetStorefrontResponseDataTheme {
  primaryColor?: string | null;
  accentColor?: string | null;
  backgroundColor?: string | null;
  textColor?: string | null;
  font?: GetStorefrontResponseDataThemeFontEnum;
  density?: GetStorefrontResponseDataThemeDensityEnum;
  buttonStyle?: GetStorefrontResponseDataThemeButtonStyleEnum;
}

export enum GetStorefrontResponseDataThemeFontEnum {
  System = 'system',
  Rounded = 'rounded',
  Display = 'display',
  Mono = 'mono',
  Serif = 'serif'
}/**
*/
export enum GetStorefrontResponseDataThemeDensityEnum {
  Compact = 'compact',
  Comfortable = 'comfortable',
  Spacious = 'spacious'
}/**
*/
export enum GetStorefrontResponseDataThemeButtonStyleEnum {
  Square = 'square',
  Pill = 'pill',
  Rounded = 'rounded'
}

export function GetStorefrontResponseDataThemeFromJSON(json: any): GetStorefrontResponseDataTheme {
  return GetStorefrontResponseDataThemeFromJSONTyped(json, false);
}

export function GetStorefrontResponseDataThemeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontResponseDataTheme {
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

export function GetStorefrontResponseDataThemeToJSON(value?: GetStorefrontResponseDataTheme | null): any {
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

