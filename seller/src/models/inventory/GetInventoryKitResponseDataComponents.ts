export interface GetInventoryKitResponseDataComponents {
	componentItemId: string;
	qty: number;
	title: string;
	sku?: string | null;
	image?: string | null;
	/** The component's available units now. */
	available: number;
	/** Complete kits this component alone could make (floor(available / qty)). */
	kitsPossible: number;
	/** True for the component that limits the kit. */
	limiting: boolean;
}
export function GetInventoryKitResponseDataComponentsFromJSON(json: any): GetInventoryKitResponseDataComponents {
	return GetInventoryKitResponseDataComponentsFromJSONTyped(json, false);
}
export function GetInventoryKitResponseDataComponentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryKitResponseDataComponents {
	if (json == null) return json;
	return {
		'componentItemId': json['componentItemId'],
		'qty': json['qty'],
		'title': json['title'],
		'sku': json['sku'] ?? undefined,
		'image': json['image'] ?? undefined,
		'available': json['available'],
		'kitsPossible': json['kitsPossible'],
		'limiting': json['limiting'],
	};
}
export function GetInventoryKitResponseDataComponentsToJSON(value?: GetInventoryKitResponseDataComponents | null): any {
	if (value == null) return value;
	return {
		'componentItemId': value.componentItemId,
		'qty': value.qty,
		'title': value.title,
		'sku': value.sku,
		'image': value.image,
		'available': value.available,
		'kitsPossible': value.kitsPossible,
		'limiting': value.limiting,
	};
}
