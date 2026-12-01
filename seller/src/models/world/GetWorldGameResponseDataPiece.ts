/** The piece people place (and buy in the decor shop: its COSM SKU). */
export interface GetWorldGameResponseDataPiece {
	model: string;
	decor: string;
	cosmeticId?: string | null;
}
export function GetWorldGameResponseDataPieceFromJSON(json: any): GetWorldGameResponseDataPiece {
	return GetWorldGameResponseDataPieceFromJSONTyped(json, false);
}
export function GetWorldGameResponseDataPieceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameResponseDataPiece {
	if (json == null) return json;
	return {
		'model': json['model'],
		'decor': json['decor'],
		'cosmeticId': json['cosmeticId'] ?? undefined,
	};
}
export function GetWorldGameResponseDataPieceToJSON(value?: GetWorldGameResponseDataPiece | null): any {
	if (value == null) return value;
	return {
		'model': value.model,
		'decor': value.decor,
		'cosmeticId': value.cosmeticId,
	};
}
