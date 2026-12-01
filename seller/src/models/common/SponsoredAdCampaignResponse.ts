import { exists, mapValues } from '../../runtime.ts';
import {
  SponsoredAdCampaignResponseData,
  SponsoredAdCampaignResponseDataFromJSON,
  SponsoredAdCampaignResponseDataFromJSONTyped,
  SponsoredAdCampaignResponseDataToJSON,
} from './SponsoredAdCampaignResponseData.ts';

export interface SponsoredAdCampaignResponse {
  data: SponsoredAdCampaignResponseData;
}

export function SponsoredAdCampaignResponseFromJSON(json: any): SponsoredAdCampaignResponse {
  return SponsoredAdCampaignResponseFromJSONTyped(json, false);
}

export function SponsoredAdCampaignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): SponsoredAdCampaignResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': SponsoredAdCampaignResponseDataFromJSON(json['data']),
  };
}

export function SponsoredAdCampaignResponseToJSON(value?: SponsoredAdCampaignResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': SponsoredAdCampaignResponseDataToJSON(value.data),
  };
}

