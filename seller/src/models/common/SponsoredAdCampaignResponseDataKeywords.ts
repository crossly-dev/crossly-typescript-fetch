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
	if (json == null) return json;
	return {
		'keyword': json['keyword'],
		'matchType': json['matchType'],
		'negative': json['negative'],
		'bidCents': json['bidCents'] ?? undefined,
	};
}
export function SponsoredAdCampaignResponseDataKeywordsToJSON(value?: SponsoredAdCampaignResponseDataKeywords | null): any {
	if (value == null) return value;
	return {
		'keyword': value.keyword,
		'matchType': value.matchType,
		'negative': value.negative,
		'bidCents': value.bidCents,
	};
}
