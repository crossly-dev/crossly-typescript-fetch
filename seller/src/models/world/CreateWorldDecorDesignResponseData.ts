export interface CreateWorldDecorDesignResponseData {
	id: string;
	sku: string;
	name: string;
	slot: string;
	unlocksKey?: string | null;
	unlocksValue?: string | null;
	priceBaseUnits?: string | null;
	maxSupply?: number | null;
	active: boolean;
}
export function CreateWorldDecorDesignResponseDataFromJSON(json: any): CreateWorldDecorDesignResponseData {
	return CreateWorldDecorDesignResponseDataFromJSONTyped(json, false);
}
export function CreateWorldDecorDesignResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldDecorDesignResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'sku': json['sku'],
		'name': json['name'],
		'slot': json['slot'],
		'unlocksKey': json['unlocksKey'] ?? undefined,
		'unlocksValue': json['unlocksValue'] ?? undefined,
		'priceBaseUnits': json['priceBaseUnits'] ?? undefined,
		'maxSupply': json['maxSupply'] ?? undefined,
		'active': json['active'],
	};
}
export function CreateWorldDecorDesignResponseDataToJSON(value?: CreateWorldDecorDesignResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'sku': value.sku,
		'name': value.name,
		'slot': value.slot,
		'unlocksKey': value.unlocksKey,
		'unlocksValue': value.unlocksValue,
		'priceBaseUnits': value.priceBaseUnits,
		'maxSupply': value.maxSupply,
		'active': value.active,
	};
}
