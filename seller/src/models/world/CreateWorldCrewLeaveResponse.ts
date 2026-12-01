import { DeleteVaultMarketOpeningWaitlistResponse, DeleteVaultMarketOpeningWaitlistResponseFromJSON, DeleteVaultMarketOpeningWaitlistResponseToJSON } from '../vault/DeleteVaultMarketOpeningWaitlistResponse.ts';
export interface CreateWorldCrewLeaveResponse {
	data: DeleteVaultMarketOpeningWaitlistResponse;
}
export function CreateWorldCrewLeaveResponseFromJSON(json: any): CreateWorldCrewLeaveResponse {
	return CreateWorldCrewLeaveResponseFromJSONTyped(json, false);
}
export function CreateWorldCrewLeaveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldCrewLeaveResponse {
	if (json == null) return json;
	return {
		'data': DeleteVaultMarketOpeningWaitlistResponseFromJSON(json['data']),
	};
}
export function CreateWorldCrewLeaveResponseToJSON(value?: CreateWorldCrewLeaveResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteVaultMarketOpeningWaitlistResponseToJSON(value.data),
	};
}
