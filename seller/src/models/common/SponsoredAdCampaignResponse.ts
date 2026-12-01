import { SponsoredAdCampaignResponseData, SponsoredAdCampaignResponseDataFromJSON, SponsoredAdCampaignResponseDataToJSON } from './SponsoredAdCampaignResponseData.ts';
export interface SponsoredAdCampaignResponse {
	data: SponsoredAdCampaignResponseData;
}
export function SponsoredAdCampaignResponseFromJSON(json: any): SponsoredAdCampaignResponse {
	return SponsoredAdCampaignResponseFromJSONTyped(json, false);
}
export function SponsoredAdCampaignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): SponsoredAdCampaignResponse {
	if (json == null) return json;
	return {
		'data': SponsoredAdCampaignResponseDataFromJSON(json['data']),
	};
}
export function SponsoredAdCampaignResponseToJSON(value?: SponsoredAdCampaignResponse | null): any {
	if (value == null) return value;
	return {
		'data': SponsoredAdCampaignResponseDataToJSON(value.data),
	};
}
