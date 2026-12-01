import { exists, mapValues } from '../../runtime.ts';
export interface SponsoredAdCampaignResponseDataPacing {
  spentTodayCents: number;
  dailyCapped: boolean;
  reason?: string | null;
}

export function SponsoredAdCampaignResponseDataPacingFromJSON(json: any): SponsoredAdCampaignResponseDataPacing {
  return SponsoredAdCampaignResponseDataPacingFromJSONTyped(json, false);
}

export function SponsoredAdCampaignResponseDataPacingFromJSONTyped(json: any, ignoreDiscriminator: boolean): SponsoredAdCampaignResponseDataPacing {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'spentTodayCents': json['spentTodayCents'],
    'dailyCapped': json['dailyCapped'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function SponsoredAdCampaignResponseDataPacingToJSON(value?: SponsoredAdCampaignResponseDataPacing | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'spentTodayCents': value.spentTodayCents,
    'dailyCapped': value.dailyCapped,
    'reason': value.reason,
  };
}

