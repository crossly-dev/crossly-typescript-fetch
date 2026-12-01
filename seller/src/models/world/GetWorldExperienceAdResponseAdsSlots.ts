import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAdResponseAdsSlots {
  adToken: string;
  slug: string;
  title: string;
  thumbnail?: string | null;
  priceCents: number;
  salePriceCents?: number | null;
  sellerDisplayName?: string | null;
}

export function GetWorldExperienceAdResponseAdsSlotsFromJSON(json: any): GetWorldExperienceAdResponseAdsSlots {
  return GetWorldExperienceAdResponseAdsSlotsFromJSONTyped(json, false);
}

export function GetWorldExperienceAdResponseAdsSlotsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAdResponseAdsSlots {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'adToken': json['adToken'],
    'slug': json['slug'],
    'title': json['title'],
    'thumbnail': !exists(json, 'thumbnail') ? undefined : json['thumbnail'],
    'priceCents': json['priceCents'],
    'salePriceCents': !exists(json, 'salePriceCents') ? undefined : json['salePriceCents'],
    'sellerDisplayName': !exists(json, 'sellerDisplayName') ? undefined : json['sellerDisplayName'],
  };
}

export function GetWorldExperienceAdResponseAdsSlotsToJSON(value?: GetWorldExperienceAdResponseAdsSlots | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'adToken': value.adToken,
    'slug': value.slug,
    'title': value.title,
    'thumbnail': value.thumbnail,
    'priceCents': value.priceCents,
    'salePriceCents': value.salePriceCents,
    'sellerDisplayName': value.sellerDisplayName,
  };
}

