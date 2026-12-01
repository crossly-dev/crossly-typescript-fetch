import { CreateVaultMarketGiftResponse, CreateVaultMarketGiftResponseFromJSON, CreateVaultMarketGiftResponseToJSON } from '../vault/CreateVaultMarketGiftResponse.ts';
export interface CreateWorldPartyInviteResponse {
	data: CreateVaultMarketGiftResponse;
}
export function CreateWorldPartyInviteResponseFromJSON(json: any): CreateWorldPartyInviteResponse {
	return CreateWorldPartyInviteResponseFromJSONTyped(json, false);
}
export function CreateWorldPartyInviteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyInviteResponse {
	if (json == null) return json;
	return {
		'data': CreateVaultMarketGiftResponseFromJSON(json['data']),
	};
}
export function CreateWorldPartyInviteResponseToJSON(value?: CreateWorldPartyInviteResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateVaultMarketGiftResponseToJSON(value.data),
	};
}
