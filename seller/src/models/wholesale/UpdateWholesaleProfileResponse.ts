import { GetWholesaleOverviewResponseDataProfile, GetWholesaleOverviewResponseDataProfileFromJSON, GetWholesaleOverviewResponseDataProfileToJSON } from './GetWholesaleOverviewResponseDataProfile.ts';
export interface UpdateWholesaleProfileResponse {
	data: GetWholesaleOverviewResponseDataProfile;
}
export function UpdateWholesaleProfileResponseFromJSON(json: any): UpdateWholesaleProfileResponse {
	return UpdateWholesaleProfileResponseFromJSONTyped(json, false);
}
export function UpdateWholesaleProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleProfileResponse {
	if (json == null) return json;
	return {
		'data': GetWholesaleOverviewResponseDataProfileFromJSON(json['data']),
	};
}
export function UpdateWholesaleProfileResponseToJSON(value?: UpdateWholesaleProfileResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWholesaleOverviewResponseDataProfileToJSON(value.data),
	};
}
