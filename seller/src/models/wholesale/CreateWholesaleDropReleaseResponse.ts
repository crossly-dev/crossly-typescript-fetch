import { CreateWholesaleDropReleaseResponseData, CreateWholesaleDropReleaseResponseDataFromJSON, CreateWholesaleDropReleaseResponseDataToJSON } from './CreateWholesaleDropReleaseResponseData.ts';
export interface CreateWholesaleDropReleaseResponse {
	data: CreateWholesaleDropReleaseResponseData;
}
export function CreateWholesaleDropReleaseResponseFromJSON(json: any): CreateWholesaleDropReleaseResponse {
	return CreateWholesaleDropReleaseResponseFromJSONTyped(json, false);
}
export function CreateWholesaleDropReleaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleDropReleaseResponse {
	if (json == null) return json;
	return {
		'data': CreateWholesaleDropReleaseResponseDataFromJSON(json['data']),
	};
}
export function CreateWholesaleDropReleaseResponseToJSON(value?: CreateWholesaleDropReleaseResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWholesaleDropReleaseResponseDataToJSON(value.data),
	};
}
