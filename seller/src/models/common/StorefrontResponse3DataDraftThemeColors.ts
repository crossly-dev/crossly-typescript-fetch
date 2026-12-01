import { exists, mapValues } from '../../runtime.ts';
export interface StorefrontResponse3DataDraftThemeColors {
  background: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
  primary: string;
  primaryText: string;
  accent: string;
  sale: string;
  headerBackground: string;
  headerText: string;
  footerBackground: string;
  footerText: string;
}

export function StorefrontResponse3DataDraftThemeColorsFromJSON(json: any): StorefrontResponse3DataDraftThemeColors {
  return StorefrontResponse3DataDraftThemeColorsFromJSONTyped(json, false);
}

export function StorefrontResponse3DataDraftThemeColorsFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse3DataDraftThemeColors {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'background': json['background'],
    'surface': json['surface'],
    'text': json['text'],
    'muted': json['muted'],
    'border': json['border'],
    'primary': json['primary'],
    'primaryText': json['primaryText'],
    'accent': json['accent'],
    'sale': json['sale'],
    'headerBackground': json['headerBackground'],
    'headerText': json['headerText'],
    'footerBackground': json['footerBackground'],
    'footerText': json['footerText'],
  };
}

export function StorefrontResponse3DataDraftThemeColorsToJSON(value?: StorefrontResponse3DataDraftThemeColors | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'background': value.background,
    'surface': value.surface,
    'text': value.text,
    'muted': value.muted,
    'border': value.border,
    'primary': value.primary,
    'primaryText': value.primaryText,
    'accent': value.accent,
    'sale': value.sale,
    'headerBackground': value.headerBackground,
    'headerText': value.headerText,
    'footerBackground': value.footerBackground,
    'footerText': value.footerText,
  };
}

