export interface GetBuyerCollectionSetResponseDataPieces {
	skuId: string;
	title: string;
	imageUrl?: string | null;
	number: number;
	owned: boolean;
	bestAskCents?: number | null;
}
export function GetBuyerCollectionSetResponseDataPiecesFromJSON(json: any): GetBuyerCollectionSetResponseDataPieces {
	return GetBuyerCollectionSetResponseDataPiecesFromJSONTyped(json, false);
}
export function GetBuyerCollectionSetResponseDataPiecesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCollectionSetResponseDataPieces {
	if (json == null) return json;
	return {
		'skuId': json['skuId'],
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'number': json['number'],
		'owned': json['owned'],
		'bestAskCents': json['bestAskCents'] ?? undefined,
	};
}
export function GetBuyerCollectionSetResponseDataPiecesToJSON(value?: GetBuyerCollectionSetResponseDataPieces | null): any {
	if (value == null) return value;
	return {
		'skuId': value.skuId,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'number': value.number,
		'owned': value.owned,
		'bestAskCents': value.bestAskCents,
	};
}
