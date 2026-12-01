import { exists } from '../../runtime.ts';
import { GetLoyaltyProgramResponseData, GetLoyaltyProgramResponseDataFromJSON, GetLoyaltyProgramResponseDataToJSON } from './GetLoyaltyProgramResponseData.ts';
export interface GetLoyaltyProgramResponse {
	data?: GetLoyaltyProgramResponseData | null;
}
export function GetLoyaltyProgramResponseFromJSON(json: any): GetLoyaltyProgramResponse {
	return GetLoyaltyProgramResponseFromJSONTyped(json, false);
}
export function GetLoyaltyProgramResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyProgramResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetLoyaltyProgramResponseDataFromJSON(json['data']),
	};
}
export function GetLoyaltyProgramResponseToJSON(value?: GetLoyaltyProgramResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetLoyaltyProgramResponseDataToJSON(value.data),
	};
}
