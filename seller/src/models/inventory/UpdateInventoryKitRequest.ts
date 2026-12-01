import { UpdateInventoryKitRequestComponents, UpdateInventoryKitRequestComponentsFromJSON, UpdateInventoryKitRequestComponentsToJSON } from './UpdateInventoryKitRequestComponents.ts';
export interface UpdateInventoryKitRequest {
	/** The full contents; an empty list turns the item back into a plain item. */
	components: Array<UpdateInventoryKitRequestComponents>;
	/** Push the kit's new count to the marketplaces it is listed on. Default true. */
	syncMarketplaces?: boolean;
}
export function UpdateInventoryKitRequestFromJSON(json: any): UpdateInventoryKitRequest {
	return UpdateInventoryKitRequestFromJSONTyped(json, false);
}
export function UpdateInventoryKitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInventoryKitRequest {
	if (json == null) return json;
	return {
		'components': ((json['components'] as Array<any>).map(UpdateInventoryKitRequestComponentsFromJSON)),
		'syncMarketplaces': json['syncMarketplaces'] ?? undefined,
	};
}
export function UpdateInventoryKitRequestToJSON(value?: UpdateInventoryKitRequest | null): any {
	if (value == null) return value;
	return {
		'components': ((value.components as Array<any>).map(UpdateInventoryKitRequestComponentsToJSON)),
		'syncMarketplaces': value.syncMarketplaces,
	};
}
