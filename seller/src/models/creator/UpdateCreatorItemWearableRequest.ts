import { exists } from '../../runtime.ts';
import { ListCreatorItemWearablesItemColourways, ListCreatorItemWearablesItemColourwaysFromJSON, ListCreatorItemWearablesItemColourwaysToJSON } from './ListCreatorItemWearablesItemColourways.ts';
export interface UpdateCreatorItemWearableRequest {
	name?: string;
	description?: string;
	maxSupply?: number | null;
	colourways?: Array<ListCreatorItemWearablesItemColourways>;
	/** Whole COSM. */
	priceCosm?: number;
}
export function UpdateCreatorItemWearableRequestFromJSON(json: any): UpdateCreatorItemWearableRequest {
	return UpdateCreatorItemWearableRequestFromJSONTyped(json, false);
}
export function UpdateCreatorItemWearableRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateCreatorItemWearableRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'description': json['description'] ?? undefined,
		'maxSupply': json['maxSupply'] ?? undefined,
		'colourways': !exists(json, 'colourways') ? undefined : ((json['colourways'] as Array<any>).map(ListCreatorItemWearablesItemColourwaysFromJSON)),
		'priceCosm': json['priceCosm'] ?? undefined,
	};
}
export function UpdateCreatorItemWearableRequestToJSON(value?: UpdateCreatorItemWearableRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'description': value.description,
		'maxSupply': value.maxSupply,
		'colourways': value.colourways === undefined ? undefined : ((value.colourways as Array<any>).map(ListCreatorItemWearablesItemColourwaysToJSON)),
		'priceCosm': value.priceCosm,
	};
}
