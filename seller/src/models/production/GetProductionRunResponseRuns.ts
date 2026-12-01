export interface GetProductionRunResponseRuns {
	id: string;
	cosmeticId: string;
	cosmeticName: string;
	previewImageUrl?: string | null;
	editionSize?: number | null;
	retailPriceCents?: number | null;
	holderPriority: boolean;
	holderPriceCents?: number | null;
}
export function GetProductionRunResponseRunsFromJSON(json: any): GetProductionRunResponseRuns {
	return GetProductionRunResponseRunsFromJSONTyped(json, false);
}
export function GetProductionRunResponseRunsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionRunResponseRuns {
	if (json == null) return json;
	return {
		'id': json['id'],
		'cosmeticId': json['cosmeticId'],
		'cosmeticName': json['cosmeticName'],
		'previewImageUrl': json['previewImageUrl'] ?? undefined,
		'editionSize': json['editionSize'] ?? undefined,
		'retailPriceCents': json['retailPriceCents'] ?? undefined,
		'holderPriority': json['holderPriority'],
		'holderPriceCents': json['holderPriceCents'] ?? undefined,
	};
}
export function GetProductionRunResponseRunsToJSON(value?: GetProductionRunResponseRuns | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'cosmeticId': value.cosmeticId,
		'cosmeticName': value.cosmeticName,
		'previewImageUrl': value.previewImageUrl,
		'editionSize': value.editionSize,
		'retailPriceCents': value.retailPriceCents,
		'holderPriority': value.holderPriority,
		'holderPriceCents': value.holderPriceCents,
	};
}
