import { exists, mapValues } from '../../runtime.ts';
export interface SponsoredAdCampaignResponseDataKeywords {
  keyword: string;
  matchType: SponsoredAdCampaignResponseDataKeywordsMatchTypeEnum;
  negative: boolean;
  bidCents?: number | null;
}

export enum SponsoredAdCampaignResponseDataKeywordsMatchTypeEnum {
  Exact = 'exact',
  Broad = 'broad',
  Phrase = 'phrase'
}

export function SponsoredAdCampaignResponseDataKeywordsFromJSON(json: any): SponsoredAdCampaignResponseDataKeywords {
  return SponsoredAdCampaignResponseDataKeywordsFromJSONTyped(json, false);
}

export function SponsoredAdCampaignResponseDataKeywordsFromJSONTyped(json: any, ignoreDiscriminator: boolean): SponsoredAdCampaignResponseDataKeywords {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'keyword': json['keyword'],
    'matchType': json['matchType'],
    'negative': json['negative'],
    'bidCents': !exists(json, 'bidCents') ? undefined : json['bidCents'],
  };
}

export function SponsoredAdCampaignResponseDataKeywordsToJSON(value?: SponsoredAdCampaignResponseDataKeywords | null): any {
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

