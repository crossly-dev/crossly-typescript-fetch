export interface CreateBrandingDropPublishResponseDataConfigFulfilment {
	vaultHeld: boolean;
	localPickup: boolean;
	shipBy?: string | null;
	preorderWindow?: { [key: string]: any; } | null;
}
export function CreateBrandingDropPublishResponseDataConfigFulfilmentFromJSON(json: any): CreateBrandingDropPublishResponseDataConfigFulfilment {
	return CreateBrandingDropPublishResponseDataConfigFulfilmentFromJSONTyped(json, false);
}
export function CreateBrandingDropPublishResponseDataConfigFulfilmentFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropPublishResponseDataConfigFulfilment {
	if (json == null) return json;
	return {
		'vaultHeld': json['vaultHeld'],
		'localPickup': json['localPickup'],
		'shipBy': json['shipBy'] ?? undefined,
		'preorderWindow': json['preorderWindow'] ?? undefined,
	};
}
export function CreateBrandingDropPublishResponseDataConfigFulfilmentToJSON(value?: CreateBrandingDropPublishResponseDataConfigFulfilment | null): any {
	if (value == null) return value;
	return {
		'vaultHeld': value.vaultHeld,
		'localPickup': value.localPickup,
		'shipBy': value.shipBy,
		'preorderWindow': value.preorderWindow,
	};
}
