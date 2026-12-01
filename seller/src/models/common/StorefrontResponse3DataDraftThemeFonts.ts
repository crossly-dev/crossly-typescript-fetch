import { exists, mapValues } from '../../runtime.ts';
export interface StorefrontResponse3DataDraftThemeFonts {
  heading: StorefrontResponse3DataDraftThemeFontsHeadingEnum;
  body: StorefrontResponse3DataDraftThemeFontsBodyEnum;
  headingUppercase: boolean;
}

export enum StorefrontResponse3DataDraftThemeFontsHeadingEnum {
  Inter = 'inter',
  DmSans = 'dm-sans',
  Manrope = 'manrope',
  Poppins = 'poppins',
  Montserrat = 'montserrat',
  WorkSans = 'work-sans',
  SpaceGrotesk = 'space-grotesk',
  Playfair = 'playfair',
  Cormorant = 'cormorant',
  Fraunces = 'fraunces',
  LibreBaskerville = 'libre-baskerville',
  BebasNeue = 'bebas-neue',
  ArchivoBlack = 'archivo-black',
  JetbrainsMono = 'jetbrains-mono'
}/**
*/
export enum StorefrontResponse3DataDraftThemeFontsBodyEnum {
  Inter = 'inter',
  DmSans = 'dm-sans',
  Manrope = 'manrope',
  Poppins = 'poppins',
  Montserrat = 'montserrat',
  WorkSans = 'work-sans',
  SpaceGrotesk = 'space-grotesk',
  Playfair = 'playfair',
  Cormorant = 'cormorant',
  Fraunces = 'fraunces',
  LibreBaskerville = 'libre-baskerville',
  BebasNeue = 'bebas-neue',
  ArchivoBlack = 'archivo-black',
  JetbrainsMono = 'jetbrains-mono'
}

export function StorefrontResponse3DataDraftThemeFontsFromJSON(json: any): StorefrontResponse3DataDraftThemeFonts {
  return StorefrontResponse3DataDraftThemeFontsFromJSONTyped(json, false);
}

export function StorefrontResponse3DataDraftThemeFontsFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse3DataDraftThemeFonts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'heading': json['heading'],
    'body': json['body'],
    'headingUppercase': json['headingUppercase'],
  };
}

export function StorefrontResponse3DataDraftThemeFontsToJSON(value?: StorefrontResponse3DataDraftThemeFonts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'heading': value.heading,
    'body': value.body,
    'headingUppercase': value.headingUppercase,
  };
}

