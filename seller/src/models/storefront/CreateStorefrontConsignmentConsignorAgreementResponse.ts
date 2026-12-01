import { CreateStorefrontConsignmentConsignorAgreementResponseData, CreateStorefrontConsignmentConsignorAgreementResponseDataFromJSON, CreateStorefrontConsignmentConsignorAgreementResponseDataToJSON } from './CreateStorefrontConsignmentConsignorAgreementResponseData.ts';
export interface CreateStorefrontConsignmentConsignorAgreementResponse {
	data: CreateStorefrontConsignmentConsignorAgreementResponseData;
}
export function CreateStorefrontConsignmentConsignorAgreementResponseFromJSON(json: any): CreateStorefrontConsignmentConsignorAgreementResponse {
	return CreateStorefrontConsignmentConsignorAgreementResponseFromJSONTyped(json, false);
}
export function CreateStorefrontConsignmentConsignorAgreementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentConsignorAgreementResponse {
	if (json == null) return json;
	return {
		'data': CreateStorefrontConsignmentConsignorAgreementResponseDataFromJSON(json['data']),
	};
}
export function CreateStorefrontConsignmentConsignorAgreementResponseToJSON(value?: CreateStorefrontConsignmentConsignorAgreementResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateStorefrontConsignmentConsignorAgreementResponseDataToJSON(value.data),
	};
}
