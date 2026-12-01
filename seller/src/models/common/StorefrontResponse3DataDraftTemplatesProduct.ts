import { exists, mapValues } from '../../runtime.ts';
/**
 * /site/:slug/products/:id: what shows under the product.
 */
export interface StorefrontResponse3DataDraftTemplatesProduct {
  showRelated: boolean;
  relatedSource: { [key: string]: any; };
  showReviews: boolean;
  showPolicies: boolean;
  showShareButtons: boolean;
  galleryLayout: StorefrontResponse3DataDraftTemplatesProductGalleryLayoutEnum;
}

export enum StorefrontResponse3DataDraftTemplatesProductGalleryLayoutEnum {
  ThumbnailsLeft = 'thumbnails-left',
  ThumbnailsBelow = 'thumbnails-below',
  Stacked = 'stacked'
}

export function StorefrontResponse3DataDraftTemplatesProductFromJSON(json: any): StorefrontResponse3DataDraftTemplatesProduct {
  return StorefrontResponse3DataDraftTemplatesProductFromJSONTyped(json, false);
}

export function StorefrontResponse3DataDraftTemplatesProductFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse3DataDraftTemplatesProduct {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'showRelated': json['showRelated'],
    'relatedSource': json['relatedSource'],
    'showReviews': json['showReviews'],
    'showPolicies': json['showPolicies'],
    'showShareButtons': json['showShareButtons'],
    'galleryLayout': json['galleryLayout'],
  };
}

export function StorefrontResponse3DataDraftTemplatesProductToJSON(value?: StorefrontResponse3DataDraftTemplatesProduct | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'showRelated': value.showRelated,
    'relatedSource': value.relatedSource,
    'showReviews': value.showReviews,
    'showPolicies': value.showPolicies,
    'showShareButtons': value.showShareButtons,
    'galleryLayout': value.galleryLayout,
  };
}

