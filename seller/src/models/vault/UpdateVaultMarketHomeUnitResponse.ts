import { GetVaultMarketHomeUnitResponse, GetVaultMarketHomeUnitResponseFromJSON, GetVaultMarketHomeUnitResponseToJSON } from './GetVaultMarketHomeUnitResponse.ts';
import { UpdateVaultMarketHomeUnitResponseRefused, UpdateVaultMarketHomeUnitResponseRefusedFromJSON, UpdateVaultMarketHomeUnitResponseRefusedToJSON } from './UpdateVaultMarketHomeUnitResponseRefused.ts';
export interface UpdateVaultMarketHomeUnitResponse {
	/** Units on show now, in the order asked. */
	placed: Array<string>;
	/** Units asked for that found no free case (the home is full): take something out, or add a case. */
	unplaced: Array<string>;
	/** Units refused, with why. */
	refused: Array<UpdateVaultMarketHomeUnitResponseRefused>;
	desk: GetVaultMarketHomeUnitResponse;
}
export function UpdateVaultMarketHomeUnitResponseFromJSON(json: any): UpdateVaultMarketHomeUnitResponse {
	return UpdateVaultMarketHomeUnitResponseFromJSONTyped(json, false);
}
export function UpdateVaultMarketHomeUnitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketHomeUnitResponse {
	if (json == null) return json;
	return {
		'placed': json['placed'],
		'unplaced': json['unplaced'],
		'refused': ((json['refused'] as Array<any>).map(UpdateVaultMarketHomeUnitResponseRefusedFromJSON)),
		'desk': GetVaultMarketHomeUnitResponseFromJSON(json['desk']),
	};
}
export function UpdateVaultMarketHomeUnitResponseToJSON(value?: UpdateVaultMarketHomeUnitResponse | null): any {
	if (value == null) return value;
	return {
		'placed': value.placed,
		'unplaced': value.unplaced,
		'refused': ((value.refused as Array<any>).map(UpdateVaultMarketHomeUnitResponseRefusedToJSON)),
		'desk': GetVaultMarketHomeUnitResponseToJSON(value.desk),
	};
}
