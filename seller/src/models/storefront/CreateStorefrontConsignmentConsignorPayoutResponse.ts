import { CreateStorefrontConsignmentConsignorPayoutResponseData, CreateStorefrontConsignmentConsignorPayoutResponseDataFromJSON, CreateStorefrontConsignmentConsignorPayoutResponseDataToJSON } from './CreateStorefrontConsignmentConsignorPayoutResponseData.ts';
export interface CreateStorefrontConsignmentConsignorPayoutResponse {
	data: CreateStorefrontConsignmentConsignorPayoutResponseData;
}
export function CreateStorefrontConsignmentConsignorPayoutResponseFromJSON(json: any): CreateStorefrontConsignmentConsignorPayoutResponse {
	return CreateStorefrontConsignmentConsignorPayoutResponseFromJSONTyped(json, false);
}
export function CreateStorefrontConsignmentConsignorPayoutResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentConsignorPayoutResponse {
	if (json == null) return json;
	return {
		'data': CreateStorefrontConsignmentConsignorPayoutResponseDataFromJSON(json['data']),
	};
}
export function CreateStorefrontConsignmentConsignorPayoutResponseToJSON(value?: CreateStorefrontConsignmentConsignorPayoutResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateStorefrontConsignmentConsignorPayoutResponseDataToJSON(value.data),
	};
}
