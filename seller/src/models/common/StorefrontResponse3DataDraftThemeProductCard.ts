import { exists, mapValues } from '../../runtime.ts';
export interface StorefrontResponse3DataDraftThemeProductCard {
  style: StorefrontResponse3DataDraftThemeProductCardStyleEnum;
  imageRatio: StorefrontResponse3DataDraftThemeProductCardImageRatioEnum;
  imageFit: StorefrontResponse3DataDraftThemeProductCardImageFitEnum;
  hover: StorefrontResponse3DataDraftThemeProductCardHoverEnum;
  showBrand: boolean;
  showSize: boolean;
  showCondition: boolean;
  showCompareAt: boolean;
  showSaleBadge: boolean;
  showSoldOut: boolean;
  quickAdd: boolean;
  align: StorefrontResponse3DataDraftThemeProductCardAlignEnum;
}

export enum StorefrontResponse3DataDraftThemeProductCardStyleEnum {
  Minimal = 'minimal',
  Standard = 'standard',
  Overlay = 'overlay',
  Bordered = 'bordered',
  Polaroid = 'polaroid'
}/**
*/
export enum StorefrontResponse3DataDraftThemeProductCardImageRatioEnum {
  _11 = '1:1',
  _34 = '3:4',
  _45 = '4:5',
  _43 = '4:3',
  _23 = '2:3'
}/**
*/
export enum StorefrontResponse3DataDraftThemeProductCardImageFitEnum {
  Cover = 'cover',
  Contain = 'contain'
}/**
*/
export enum StorefrontResponse3DataDraftThemeProductCardHoverEnum {
  None = 'none',
  Zoom = 'zoom',
  Swap = 'swap',
  Lift = 'lift'
}/**
*/
export enum StorefrontResponse3DataDraftThemeProductCardAlignEnum {
  Left = 'left',
  Center = 'center'
}

export function StorefrontResponse3DataDraftThemeProductCardFromJSON(json: any): StorefrontResponse3DataDraftThemeProductCard {
  return StorefrontResponse3DataDraftThemeProductCardFromJSONTyped(json, false);
}

export function StorefrontResponse3DataDraftThemeProductCardFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse3DataDraftThemeProductCard {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'style': json['style'],
    'imageRatio': json['imageRatio'],
    'imageFit': json['imageFit'],
    'hover': json['hover'],
    'showBrand': json['showBrand'],
    'showSize': json['showSize'],
    'showCondition': json['showCondition'],
    'showCompareAt': json['showCompareAt'],
    'showSaleBadge': json['showSaleBadge'],
    'showSoldOut': json['showSoldOut'],
    'quickAdd': json['quickAdd'],
    'align': json['align'],
  };
}

export function StorefrontResponse3DataDraftThemeProductCardToJSON(value?: StorefrontResponse3DataDraftThemeProductCard | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'style': value.style,
    'imageRatio': value.imageRatio,
    'imageFit': value.imageFit,
    'hover': value.hover,
    'showBrand': value.showBrand,
    'showSize': value.showSize,
    'showCondition': value.showCondition,
    'showCompareAt': value.showCompareAt,
    'showSaleBadge': value.showSaleBadge,
    'showSoldOut': value.showSoldOut,
    'quickAdd': value.quickAdd,
    'align': value.align,
  };
}

