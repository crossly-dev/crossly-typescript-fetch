import { exists, mapValues } from '../../runtime.ts';
import {
  ListBrandingDropsItemConfigPromotionNotify,
  ListBrandingDropsItemConfigPromotionNotifyFromJSON,
  ListBrandingDropsItemConfigPromotionNotifyFromJSONTyped,
  ListBrandingDropsItemConfigPromotionNotifyToJSON,
} from './ListBrandingDropsItemConfigPromotionNotify.ts';

export interface ListBrandingDropsItemConfigPromotion {
  featuredRequest: boolean;
  countdownPage: boolean;
  notify: ListBrandingDropsItemConfigPromotionNotify;
  adsCampaignId?: string | null;
  shareImageUrl?: string | null;
  pressKitAssetIds?: Array<string> | null;
}

export function ListBrandingDropsItemConfigPromotionFromJSON(json: any): ListBrandingDropsItemConfigPromotion {
  return ListBrandingDropsItemConfigPromotionFromJSONTyped(json, false);
}

export function ListBrandingDropsItemConfigPromotionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigPromotion {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'featuredRequest': json['featuredRequest'],
    'countdownPage': json['countdownPage'],
    'notify': ListBrandingDropsItemConfigPromotionNotifyFromJSON(json['notify']),
    'adsCampaignId': !exists(json, 'adsCampaignId') ? undefined : json['adsCampaignId'],
    'shareImageUrl': !exists(json, 'shareImageUrl') ? undefined : json['shareImageUrl'],
    'pressKitAssetIds': !exists(json, 'pressKitAssetIds') ? undefined : json['pressKitAssetIds'],
  };
}

export function ListBrandingDropsItemConfigPromotionToJSON(value?: ListBrandingDropsItemConfigPromotion | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'featuredRequest': value.featuredRequest,
    'countdownPage': value.countdownPage,
    'notify': ListBrandingDropsItemConfigPromotionNotifyToJSON(value.notify),
    'adsCampaignId': value.adsCampaignId,
    'shareImageUrl': value.shareImageUrl,
    'pressKitAssetIds': value.pressKitAssetIds,
  };
}

