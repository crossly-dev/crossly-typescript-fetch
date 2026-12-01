import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldConventionFullRequestPromotion {
  /**
   * An Ads campaign promoting the convention (Hub > Ads), when the organiser links one.
   */
  adsCampaignId?: string | null;
  /**
   * Listed in Branding > Events (buyers find it there). On by default.
   */
  brandingEvent?: boolean;
  /**
   * Ask Crossly to feature it on the world's What's on board.
   */
  featuredRequested?: boolean;
}

export function CreateWorldConventionFullRequestPromotionFromJSON(json: any): CreateWorldConventionFullRequestPromotion {
  return CreateWorldConventionFullRequestPromotionFromJSONTyped(json, false);
}

export function CreateWorldConventionFullRequestPromotionFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionFullRequestPromotion {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'adsCampaignId': !exists(json, 'adsCampaignId') ? undefined : json['adsCampaignId'],
    'brandingEvent': !exists(json, 'brandingEvent') ? undefined : json['brandingEvent'],
    'featuredRequested': !exists(json, 'featuredRequested') ? undefined : json['featuredRequested'],
  };
}

export function CreateWorldConventionFullRequestPromotionToJSON(value?: CreateWorldConventionFullRequestPromotion | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'adsCampaignId': value.adsCampaignId,
    'brandingEvent': value.brandingEvent,
    'featuredRequested': value.featuredRequested,
  };
}

