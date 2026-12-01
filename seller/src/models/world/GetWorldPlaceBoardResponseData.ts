import { exists } from '../../runtime.ts';
import { GetWorldPlaceBoardResponseDataDesk, GetWorldPlaceBoardResponseDataDeskFromJSON, GetWorldPlaceBoardResponseDataDeskToJSON } from './GetWorldPlaceBoardResponseDataDesk.ts';
import { GetWorldPlaceBoardResponseDataIndexes, GetWorldPlaceBoardResponseDataIndexesFromJSON, GetWorldPlaceBoardResponseDataIndexesToJSON } from './GetWorldPlaceBoardResponseDataIndexes.ts';
import { GetWorldPlaceBoardResponseDataVaultMovers, GetWorldPlaceBoardResponseDataVaultMoversFromJSON, GetWorldPlaceBoardResponseDataVaultMoversToJSON } from './GetWorldPlaceBoardResponseDataVaultMovers.ts';
import { GetWorldPlaceBoardResponseDataWants, GetWorldPlaceBoardResponseDataWantsFromJSON, GetWorldPlaceBoardResponseDataWantsToJSON } from './GetWorldPlaceBoardResponseDataWants.ts';
export interface GetWorldPlaceBoardResponseData {
	wants: Array<GetWorldPlaceBoardResponseDataWants>;
	vaultMovers: Array<GetWorldPlaceBoardResponseDataVaultMovers>;
	desk?: GetWorldPlaceBoardResponseDataDesk | null;
	indexes?: Array<GetWorldPlaceBoardResponseDataIndexes> | null;
}
export function GetWorldPlaceBoardResponseDataFromJSON(json: any): GetWorldPlaceBoardResponseData {
	return GetWorldPlaceBoardResponseDataFromJSONTyped(json, false);
}
export function GetWorldPlaceBoardResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceBoardResponseData {
	if (json == null) return json;
	return {
		'wants': ((json['wants'] as Array<any>).map(GetWorldPlaceBoardResponseDataWantsFromJSON)),
		'vaultMovers': ((json['vaultMovers'] as Array<any>).map(GetWorldPlaceBoardResponseDataVaultMoversFromJSON)),
		'desk': !exists(json, 'desk') ? undefined : GetWorldPlaceBoardResponseDataDeskFromJSON(json['desk']),
		'indexes': !exists(json, 'indexes') ? undefined : (json['indexes'] === null ? null : (json['indexes'] as Array<any>).map(GetWorldPlaceBoardResponseDataIndexesFromJSON)),
	};
}
export function GetWorldPlaceBoardResponseDataToJSON(value?: GetWorldPlaceBoardResponseData | null): any {
	if (value == null) return value;
	return {
		'wants': ((value.wants as Array<any>).map(GetWorldPlaceBoardResponseDataWantsToJSON)),
		'vaultMovers': ((value.vaultMovers as Array<any>).map(GetWorldPlaceBoardResponseDataVaultMoversToJSON)),
		'desk': GetWorldPlaceBoardResponseDataDeskToJSON(value.desk),
		'indexes': value.indexes === undefined ? undefined : (value.indexes === null ? null : (value.indexes as Array<any>).map(GetWorldPlaceBoardResponseDataIndexesToJSON)),
	};
}
