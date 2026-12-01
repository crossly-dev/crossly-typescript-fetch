import { exists, mapValues } from '../../runtime.ts';
export interface CreateMarketplaceAdCampaignEnrolRequest {
  add?: Array<string>;
  remove?: Array<string>;
  ratePct?: number;
  /**
   * Skip a listing whose price minus the ad fee falls below its break-even offer floor (default on).
   */
  marginGuard?: boolean;
  /**
   * With the guard: lower the rate per listing to what its margin allows instead of skipping it.
   */
  lowerRateToMargin?: boolean;
  dryRun?: boolean;
}

export function CreateMarketplaceAdCampaignEnrolRequestFromJSON(json: any): CreateMarketplaceAdCampaignEnrolRequest {
  return CreateMarketplaceAdCampaignEnrolRequestFromJSONTyped(json, false);
}

export function CreateMarketplaceAdCampaignEnrolRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketplaceAdCampaignEnrolRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'add': !exists(json, 'add') ? undefined : json['add'],
    'remove': !exists(json, 'remove') ? undefined : json['remove'],
    'ratePct': !exists(json, 'ratePct') ? undefined : json['ratePct'],
    'marginGuard': !exists(json, 'marginGuard') ? undefined : json['marginGuard'],
    'lowerRateToMargin': !exists(json, 'lowerRateToMargin') ? undefined : json['lowerRateToMargin'],
    'dryRun': !exists(json, 'dryRun') ? undefined : json['dryRun'],
  };
}

export function CreateMarketplaceAdCampaignEnrolRequestToJSON(value?: CreateMarketplaceAdCampaignEnrolRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'add': value.add,
    'remove': value.remove,
    'ratePct': value.ratePct,
    'marginGuard': value.marginGuard,
    'lowerRateToMargin': value.lowerRateToMargin,
    'dryRun': value.dryRun,
  };
}

