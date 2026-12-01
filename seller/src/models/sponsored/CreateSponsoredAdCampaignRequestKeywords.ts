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
	if (json == null) return json;
	return {
		'keyword': json['keyword'],
		'matchType': json['matchType'] ?? undefined,
		'negative': json['negative'] ?? undefined,
		'bidCents': json['bidCents'] ?? undefined,
	};
}
export function CreateSponsoredAdCampaignRequestKeywordsToJSON(value?: CreateSponsoredAdCampaignRequestKeywords | null): any {
	if (value == null) return value;
	return {
		'keyword': value.keyword,
		'matchType': value.matchType,
		'negative': value.negative,
		'bidCents': value.bidCents,
	};
}
