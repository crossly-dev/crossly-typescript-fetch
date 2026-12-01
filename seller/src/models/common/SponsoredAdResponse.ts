import { SponsoredAdResponseData, SponsoredAdResponseDataFromJSON, SponsoredAdResponseDataToJSON } from './SponsoredAdResponseData.ts';
export interface SponsoredAdResponse {
	data: SponsoredAdResponseData;
}
export function SponsoredAdResponseFromJSON(json: any): SponsoredAdResponse {
	return SponsoredAdResponseFromJSONTyped(json, false);
}
export function SponsoredAdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): SponsoredAdResponse {
	if (json == null) return json;
	return {
		'data': SponsoredAdResponseDataFromJSON(json['data']),
	};
}
export function SponsoredAdResponseToJSON(value?: SponsoredAdResponse | null): any {
	if (value == null) return value;
	return {
		'data': SponsoredAdResponseDataToJSON(value.data),
	};
}
