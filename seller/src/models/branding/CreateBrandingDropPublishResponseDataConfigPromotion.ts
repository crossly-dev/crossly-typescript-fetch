import { exists, mapValues } from '../../runtime.ts';
export interface CreateBrandingDropPublishResponseDataConfigPromotion {
  featuredRequest: boolean;
  countdownPage: boolean;
  notify: { [key: string]: any; };
  adsCampaignId?: string | null;
  shareImageUrl?: string | null;
  pressKitAssetIds?: Array<string> | null;
}

export function CreateBrandingDropPublishResponseDataConfigPromotionFromJSON(json: any): CreateBrandingDropPublishResponseDataConfigPromotion {
  return CreateBrandingDropPublishResponseDataConfigPromotionFromJSONTyped(json, false);
}

export function CreateBrandingDropPublishResponseDataConfigPromotionFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropPublishResponseDataConfigPromotion {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'featuredRequest': json['featuredRequest'],
    'countdownPage': json['countdownPage'],
    'notify': json['notify'],
    'adsCampaignId': !exists(json, 'adsCampaignId') ? undefined : json['adsCampaignId'],
    'shareImageUrl': !exists(json, 'shareImageUrl') ? undefined : json['shareImageUrl'],
    'pressKitAssetIds': !exists(json, 'pressKitAssetIds') ? undefined : json['pressKitAssetIds'],
  };
}

export function CreateBrandingDropPublishResponseDataConfigPromotionToJSON(value?: CreateBrandingDropPublishResponseDataConfigPromotion | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'featuredRequest': value.featuredRequest,
    'countdownPage': value.countdownPage,
    'notify': value.notify,
    'adsCampaignId': value.adsCampaignId,
    'shareImageUrl': value.shareImageUrl,
    'pressKitAssetIds': value.pressKitAssetIds,
  };
}

