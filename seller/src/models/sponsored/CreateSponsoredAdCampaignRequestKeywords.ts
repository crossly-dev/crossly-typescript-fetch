import { exists, mapValues } from '../../runtime.ts';
export interface CreateSponsoredAdCampaignRequestKeywords {
  keyword: string;
  matchType?: CreateSponsoredAdCampaignRequestKeywordsMatchTypeEnum;
  negative?: boolean;
  bidCents?: number | null;
}

export enum CreateSponsoredAdCampaignRequestKeywordsMatchTypeEnum {
  Broad = 'broad',
  Phrase = 'phrase',
  Exact = 'exact'
}

export function CreateSponsoredAdCampaignRequestKeywordsFromJSON(json: any): CreateSponsoredAdCampaignRequestKeywords {
  return CreateSponsoredAdCampaignRequestKeywordsFromJSONTyped(json, false);
}

export function CreateSponsoredAdCampaignRequestKeywordsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSponsoredAdCampaignRequestKeywords {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'keyword': json['keyword'],
    'matchType': !exists(json, 'matchType') ? undefined : json['matchType'],
    'negative': !exists(json, 'negative') ? undefined : json['negative'],
    'bidCents': !exists(json, 'bidCents') ? undefined : json['bidCents'],
  };
}

export function CreateSponsoredAdCampaignRequestKeywordsToJSON(value?: CreateSponsoredAdCampaignRequestKeywords | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'keyword': value.keyword,
    'matchType': value.matchType,
    'negative': value.negative,
    'bidCents': value.bidCents,
  };
}

