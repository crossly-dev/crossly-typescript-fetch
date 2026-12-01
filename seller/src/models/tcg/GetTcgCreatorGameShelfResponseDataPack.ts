export interface GetTcgCreatorGameShelfResponseDataPack {
	designId: string;
	name: string;
	priceBaseUnits: string;
	maxSupply?: number | null;
	minted: number;
	active: boolean;
	imageUrl?: string | null;
}
export function GetTcgCreatorGameShelfResponseDataPackFromJSON(json: any): GetTcgCreatorGameShelfResponseDataPack {
	return GetTcgCreatorGameShelfResponseDataPackFromJSONTyped(json, false);
}
export function GetTcgCreatorGameShelfResponseDataPackFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGameShelfResponseDataPack {
	if (json == null) return json;
	return {
		'designId': json['designId'],
		'name': json['name'],
		'priceBaseUnits': json['priceBaseUnits'],
		'maxSupply': json['maxSupply'] ?? undefined,
		'minted': json['minted'],
		'active': json['active'],
		'imageUrl': json['imageUrl'] ?? undefined,
	};
}
export function GetTcgCreatorGameShelfResponseDataPackToJSON(value?: GetTcgCreatorGameShelfResponseDataPack | null): any {
	if (value == null) return value;
	return {
		'designId': value.designId,
		'name': value.name,
		'priceBaseUnits': value.priceBaseUnits,
		'maxSupply': value.maxSupply,
		'minted': value.minted,
		'active': value.active,
		'imageUrl': value.imageUrl,
	};
}
