import { GetVaultMarketGradeToVaultCandidateResponseInventory, GetVaultMarketGradeToVaultCandidateResponseInventoryFromJSON, GetVaultMarketGradeToVaultCandidateResponseInventoryToJSON } from './GetVaultMarketGradeToVaultCandidateResponseInventory.ts';
import { ListVaultMarketGradeToVaultItemGates, ListVaultMarketGradeToVaultItemGatesFromJSON, ListVaultMarketGradeToVaultItemGatesToJSON } from './ListVaultMarketGradeToVaultItemGates.ts';
export interface GetVaultMarketGradeToVaultCandidateResponse {
	inventory: Array<GetVaultMarketGradeToVaultCandidateResponseInventory>;
	vaultUnits: Array<GetVaultMarketGradeToVaultCandidateResponseInventory>;
	gates: ListVaultMarketGradeToVaultItemGates;
}
export function GetVaultMarketGradeToVaultCandidateResponseFromJSON(json: any): GetVaultMarketGradeToVaultCandidateResponse {
	return GetVaultMarketGradeToVaultCandidateResponseFromJSONTyped(json, false);
}
export function GetVaultMarketGradeToVaultCandidateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradeToVaultCandidateResponse {
	if (json == null) return json;
	return {
		'inventory': ((json['inventory'] as Array<any>).map(GetVaultMarketGradeToVaultCandidateResponseInventoryFromJSON)),
		'vaultUnits': ((json['vaultUnits'] as Array<any>).map(GetVaultMarketGradeToVaultCandidateResponseInventoryFromJSON)),
		'gates': ListVaultMarketGradeToVaultItemGatesFromJSON(json['gates']),
	};
}
export function GetVaultMarketGradeToVaultCandidateResponseToJSON(value?: GetVaultMarketGradeToVaultCandidateResponse | null): any {
	if (value == null) return value;
	return {
		'inventory': ((value.inventory as Array<any>).map(GetVaultMarketGradeToVaultCandidateResponseInventoryToJSON)),
		'vaultUnits': ((value.vaultUnits as Array<any>).map(GetVaultMarketGradeToVaultCandidateResponseInventoryToJSON)),
		'gates': ListVaultMarketGradeToVaultItemGatesToJSON(value.gates),
	};
}
