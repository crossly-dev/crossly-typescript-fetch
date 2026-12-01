import { GetStorefrontConsignmentNeedsYouResponseData, GetStorefrontConsignmentNeedsYouResponseDataFromJSON, GetStorefrontConsignmentNeedsYouResponseDataToJSON } from './GetStorefrontConsignmentNeedsYouResponseData.ts';
export interface GetStorefrontConsignmentNeedsYouResponse {
	data: GetStorefrontConsignmentNeedsYouResponseData;
}
export function GetStorefrontConsignmentNeedsYouResponseFromJSON(json: any): GetStorefrontConsignmentNeedsYouResponse {
	return GetStorefrontConsignmentNeedsYouResponseFromJSONTyped(json, false);
}
export function GetStorefrontConsignmentNeedsYouResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontConsignmentNeedsYouResponse {
	if (json == null) return json;
	return {
		'data': GetStorefrontConsignmentNeedsYouResponseDataFromJSON(json['data']),
	};
}
export function GetStorefrontConsignmentNeedsYouResponseToJSON(value?: GetStorefrontConsignmentNeedsYouResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetStorefrontConsignmentNeedsYouResponseDataToJSON(value.data),
	};
}
