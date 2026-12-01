import { CreateStorefrontConsignmentIntakeAcceptResponseData, CreateStorefrontConsignmentIntakeAcceptResponseDataFromJSON, CreateStorefrontConsignmentIntakeAcceptResponseDataToJSON } from './CreateStorefrontConsignmentIntakeAcceptResponseData.ts';
export interface CreateStorefrontConsignmentIntakeAcceptResponse {
	data: CreateStorefrontConsignmentIntakeAcceptResponseData;
}
export function CreateStorefrontConsignmentIntakeAcceptResponseFromJSON(json: any): CreateStorefrontConsignmentIntakeAcceptResponse {
	return CreateStorefrontConsignmentIntakeAcceptResponseFromJSONTyped(json, false);
}
export function CreateStorefrontConsignmentIntakeAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentIntakeAcceptResponse {
	if (json == null) return json;
	return {
		'data': CreateStorefrontConsignmentIntakeAcceptResponseDataFromJSON(json['data']),
	};
}
export function CreateStorefrontConsignmentIntakeAcceptResponseToJSON(value?: CreateStorefrontConsignmentIntakeAcceptResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateStorefrontConsignmentIntakeAcceptResponseDataToJSON(value.data),
	};
}
