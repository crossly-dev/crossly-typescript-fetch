import { exists } from '../../runtime.ts';
import { GetWorldStandResponseDataStandsTakenBy, GetWorldStandResponseDataStandsTakenByFromJSON, GetWorldStandResponseDataStandsTakenByToJSON } from './GetWorldStandResponseDataStandsTakenBy.ts';
export interface GetWorldStandResponseDataStands {
	/** What world.boothSpotIndex stores (0 = the first). */
	index: number;
	name: string;
	/** The display it is (space profile label). */
	display: string;
	units: number;
	/** How many items it shows (its size). */
	capacity: number;
	/** Another drop of the store, not ended, already stands there. */
	taken: boolean;
	takenBy?: GetWorldStandResponseDataStandsTakenBy | null;
	/** null: a stand in the seller's own place costs nothing extra. */
	priceCents?: number | null;
}
export function GetWorldStandResponseDataStandsFromJSON(json: any): GetWorldStandResponseDataStands {
	return GetWorldStandResponseDataStandsFromJSONTyped(json, false);
}
export function GetWorldStandResponseDataStandsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStandResponseDataStands {
	if (json == null) return json;
	return {
		'index': json['index'],
		'name': json['name'],
		'display': json['display'],
		'units': json['units'],
		'capacity': json['capacity'],
		'taken': json['taken'],
		'takenBy': !exists(json, 'takenBy') ? undefined : GetWorldStandResponseDataStandsTakenByFromJSON(json['takenBy']),
		'priceCents': json['priceCents'] ?? undefined,
	};
}
export function GetWorldStandResponseDataStandsToJSON(value?: GetWorldStandResponseDataStands | null): any {
	if (value == null) return value;
	return {
		'index': value.index,
		'name': value.name,
		'display': value.display,
		'units': value.units,
		'capacity': value.capacity,
		'taken': value.taken,
		'takenBy': GetWorldStandResponseDataStandsTakenByToJSON(value.takenBy),
		'priceCents': value.priceCents,
	};
}
