export interface CreateWorldInteractiveDesignRequest {
	name: string;
	footprint: CreateWorldInteractiveDesignRequestFootprintEnum;
	/** COSM base units as a STRING (bigint, six decimals). */
	priceBaseUnits: string;
	tint?: string;
	description?: string;
	maxSupply?: number | null;
	source?: string;
}
export enum CreateWorldInteractiveDesignRequestFootprintEnum {
	F = 'f',
	L = 'l',
	M = 'm',
	S = 's'
}
export function CreateWorldInteractiveDesignRequestFromJSON(json: any): CreateWorldInteractiveDesignRequest {
	return CreateWorldInteractiveDesignRequestFromJSONTyped(json, false);
}
export function CreateWorldInteractiveDesignRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveDesignRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'footprint': json['footprint'],
		'priceBaseUnits': json['priceBaseUnits'],
		'tint': json['tint'] ?? undefined,
		'description': json['description'] ?? undefined,
		'maxSupply': json['maxSupply'] ?? undefined,
		'source': json['source'] ?? undefined,
	};
}
export function CreateWorldInteractiveDesignRequestToJSON(value?: CreateWorldInteractiveDesignRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'footprint': value.footprint,
		'priceBaseUnits': value.priceBaseUnits,
		'tint': value.tint,
		'description': value.description,
		'maxSupply': value.maxSupply,
		'source': value.source,
	};
}
