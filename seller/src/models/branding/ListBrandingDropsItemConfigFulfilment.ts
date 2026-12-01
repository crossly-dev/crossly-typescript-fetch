import { exists } from '../../runtime.ts';
import { FromTo, FromToFromJSON, FromToToJSON } from '../common/FromTo.ts';
export interface ListBrandingDropsItemConfigFulfilment {
	vaultHeld: boolean;
	localPickup: boolean;
	shipBy?: string | null;
	preorderWindow?: FromTo | null;
}
export function ListBrandingDropsItemConfigFulfilmentFromJSON(json: any): ListBrandingDropsItemConfigFulfilment {
	return ListBrandingDropsItemConfigFulfilmentFromJSONTyped(json, false);
}
export function ListBrandingDropsItemConfigFulfilmentFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigFulfilment {
	if (json == null) return json;
	return {
		'vaultHeld': json['vaultHeld'],
		'localPickup': json['localPickup'],
		'shipBy': json['shipBy'] ?? undefined,
		'preorderWindow': !exists(json, 'preorderWindow') ? undefined : FromToFromJSON(json['preorderWindow']),
	};
}
export function ListBrandingDropsItemConfigFulfilmentToJSON(value?: ListBrandingDropsItemConfigFulfilment | null): any {
	if (value == null) return value;
	return {
		'vaultHeld': value.vaultHeld,
		'localPickup': value.localPickup,
		'shipBy': value.shipBy,
		'preorderWindow': FromToToJSON(value.preorderWindow),
	};
}
