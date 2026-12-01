import { exists, mapValues } from '../../runtime.ts';
export interface CreateLookbookResponseDataDesignBrand {
  colors: Array<string>;
  logoUrl?: string | null;
  headingFont: CreateLookbookResponseDataDesignBrandHeadingFontEnum;
  bodyFont: CreateLookbookResponseDataDesignBrandBodyFontEnum;
  shopName?: string | null;
}

export enum CreateLookbookResponseDataDesignBrandHeadingFontEnum {
  System = 'system',
  Inter = 'inter',
  SpaceGrotesk = 'space-grotesk',
  Playfair = 'playfair',
  Cormorant = 'cormorant',
  ArchivoBlack = 'archivo-black',
  DmSerif = 'dm-serif',
  Syne = 'syne',
  Bebas = 'bebas',
  Caveat = 'caveat',
  Mono = 'mono',
  Serif = 'serif'
}/**
*/
export enum CreateLookbookResponseDataDesignBrandBodyFontEnum {
  System = 'system',
  Inter = 'inter',
  SpaceGrotesk = 'space-grotesk',
  Playfair = 'playfair',
  Cormorant = 'cormorant',
  ArchivoBlack = 'archivo-black',
  DmSerif = 'dm-serif',
  Syne = 'syne',
  Bebas = 'bebas',
  Caveat = 'caveat',
  Mono = 'mono',
  Serif = 'serif'
}

export function CreateLookbookResponseDataDesignBrandFromJSON(json: any): CreateLookbookResponseDataDesignBrand {
  return CreateLookbookResponseDataDesignBrandFromJSONTyped(json, false);
}

export function CreateLookbookResponseDataDesignBrandFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookResponseDataDesignBrand {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'colors': json['colors'],
    'logoUrl': !exists(json, 'logoUrl') ? undefined : json['logoUrl'],
    'headingFont': json['headingFont'],
    'bodyFont': json['bodyFont'],
    'shopName': !exists(json, 'shopName') ? undefined : json['shopName'],
  };
}

export function CreateLookbookResponseDataDesignBrandToJSON(value?: CreateLookbookResponseDataDesignBrand | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'colors': value.colors,
    'logoUrl': value.logoUrl,
    'headingFont': value.headingFont,
    'bodyFont': value.bodyFont,
    'shopName': value.shopName,
  };
}

