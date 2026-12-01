import { CreateCbxStakeTierResponseData, CreateCbxStakeTierResponseDataFromJSON, CreateCbxStakeTierResponseDataToJSON } from './CreateCbxStakeTierResponseData.ts';
export interface CreateCbxStakeTierResponse {
	data: CreateCbxStakeTierResponseData;
}
export function CreateCbxStakeTierResponseFromJSON(json: any): CreateCbxStakeTierResponse {
	return CreateCbxStakeTierResponseFromJSONTyped(json, false);
}
export function CreateCbxStakeTierResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxStakeTierResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxStakeTierResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxStakeTierResponseToJSON(value?: CreateCbxStakeTierResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxStakeTierResponseDataToJSON(value.data),
	};
}
