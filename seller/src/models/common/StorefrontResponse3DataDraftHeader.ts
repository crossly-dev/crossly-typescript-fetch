import { exists, mapValues } from '../../runtime.ts';
export interface StorefrontResponse3DataDraftHeader {
  layout: StorefrontResponse3DataDraftHeaderLayoutEnum;
  sticky: boolean;
  transparentOverHero: boolean;
  showSearch: boolean;
  showCart: boolean;
  showAccount: boolean;
  logoHeight: number;
  /**
   * Shown instead of the logo when there is none / beside it.
   */
  showStoreName: boolean;
  nav: Array<{ [key: string]: any; }>;
}

export enum StorefrontResponse3DataDraftHeaderLayoutEnum {
  Split = 'split',
  Minimal = 'minimal',
  LogoLeft = 'logo-left',
  LogoCenter = 'logo-center'
}

export function StorefrontResponse3DataDraftHeaderFromJSON(json: any): StorefrontResponse3DataDraftHeader {
  return StorefrontResponse3DataDraftHeaderFromJSONTyped(json, false);
}

export function StorefrontResponse3DataDraftHeaderFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse3DataDraftHeader {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'layout': json['layout'],
    'sticky': json['sticky'],
    'transparentOverHero': json['transparentOverHero'],
    'showSearch': json['showSearch'],
    'showCart': json['showCart'],
    'showAccount': json['showAccount'],
    'logoHeight': json['logoHeight'],
    'showStoreName': json['showStoreName'],
    'nav': json['nav'],
  };
}

export function StorefrontResponse3DataDraftHeaderToJSON(value?: StorefrontResponse3DataDraftHeader | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'layout': value.layout,
    'sticky': value.sticky,
    'transparentOverHero': value.transparentOverHero,
    'showSearch': value.showSearch,
    'showCart': value.showCart,
    'showAccount': value.showAccount,
    'logoHeight': value.logoHeight,
    'showStoreName': value.showStoreName,
    'nav': value.nav,
  };
}

