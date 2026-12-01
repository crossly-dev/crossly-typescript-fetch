import { GetVaultMarketJointByIdResponseGate, GetVaultMarketJointByIdResponseGateFromJSON, GetVaultMarketJointByIdResponseGateToJSON } from './GetVaultMarketJointByIdResponseGate.ts';
import { GetVaultMarketJointResponseInvitations, GetVaultMarketJointResponseInvitationsFromJSON, GetVaultMarketJointResponseInvitationsToJSON } from './GetVaultMarketJointResponseInvitations.ts';
import { GetVaultMarketJointResponseVaults, GetVaultMarketJointResponseVaultsFromJSON, GetVaultMarketJointResponseVaultsToJSON } from './GetVaultMarketJointResponseVaults.ts';
export interface GetVaultMarketJointResponse {
	gate: GetVaultMarketJointByIdResponseGate;
	vaults: Array<GetVaultMarketJointResponseVaults>;
	invitations: Array<GetVaultMarketJointResponseInvitations>;
}
export function GetVaultMarketJointResponseFromJSON(json: any): GetVaultMarketJointResponse {
	return GetVaultMarketJointResponseFromJSONTyped(json, false);
}
export function GetVaultMarketJointResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketJointResponse {
	if (json == null) return json;
	return {
		'gate': GetVaultMarketJointByIdResponseGateFromJSON(json['gate']),
		'vaults': ((json['vaults'] as Array<any>).map(GetVaultMarketJointResponseVaultsFromJSON)),
		'invitations': ((json['invitations'] as Array<any>).map(GetVaultMarketJointResponseInvitationsFromJSON)),
	};
}
export function GetVaultMarketJointResponseToJSON(value?: GetVaultMarketJointResponse | null): any {
	if (value == null) return value;
	return {
		'gate': GetVaultMarketJointByIdResponseGateToJSON(value.gate),
		'vaults': ((value.vaults as Array<any>).map(GetVaultMarketJointResponseVaultsToJSON)),
		'invitations': ((value.invitations as Array<any>).map(GetVaultMarketJointResponseInvitationsToJSON)),
	};
}
