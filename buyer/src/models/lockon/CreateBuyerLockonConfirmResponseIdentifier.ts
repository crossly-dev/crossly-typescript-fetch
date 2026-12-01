export interface CreateBuyerLockonConfirmResponseIdentifier {
	ns: CreateBuyerLockonConfirmResponseIdentifierNsEnum;
	value: string;
}
export enum CreateBuyerLockonConfirmResponseIdentifierNsEnum {
	Discogs = 'discogs',
	Tcgplayer = 'tcgplayer',
	Gtin = 'gtin',
	StyleCode = 'style_code',
	LegoSet = 'lego_set',
	Asin = 'asin'
}
export function CreateBuyerLockonConfirmResponseIdentifierFromJSON(json: any): CreateBuyerLockonConfirmResponseIdentifier {
	return CreateBuyerLockonConfirmResponseIdentifierFromJSONTyped(json, false);
}
export function CreateBuyerLockonConfirmResponseIdentifierFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLockonConfirmResponseIdentifier {
	if (json == null) return json;
	return {
		'ns': json['ns'],
		'value': json['value'],
	};
}
export function CreateBuyerLockonConfirmResponseIdentifierToJSON(value?: CreateBuyerLockonConfirmResponseIdentifier | null): any {
	if (value == null) return value;
	return {
		'ns': value.ns,
		'value': value.value,
	};
}
