import { exists, mapValues } from '../../runtime.ts';
export interface CreateMarketingCampaignTestResponseData {
  ok: boolean;
  to: string;
}

export function CreateMarketingCampaignTestResponseDataFromJSON(json: any): CreateMarketingCampaignTestResponseData {
  return CreateMarketingCampaignTestResponseDataFromJSONTyped(json, false);
}

export function CreateMarketingCampaignTestResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketingCampaignTestResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'to': json['to'],
  };
}

export function CreateMarketingCampaignTestResponseDataToJSON(value?: CreateMarketingCampaignTestResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'to': value.to,
  };
}

