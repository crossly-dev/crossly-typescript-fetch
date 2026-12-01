export interface CreateMagicScanResponsePhotoIdentifierIdentifier {
	namespace: CreateMagicScanResponsePhotoIdentifierIdentifierNamespaceEnum;
	value: string;
}
export enum CreateMagicScanResponsePhotoIdentifierIdentifierNamespaceEnum {
	Discogs = 'discogs',
	Tcgplayer = 'tcgplayer',
	Gtin = 'gtin',
	StyleCode = 'style_code',
	LegoSet = 'lego_set',
	Asin = 'asin'
}
export function CreateMagicScanResponsePhotoIdentifierIdentifierFromJSON(json: any): CreateMagicScanResponsePhotoIdentifierIdentifier {
	return CreateMagicScanResponsePhotoIdentifierIdentifierFromJSONTyped(json, false);
}
export function CreateMagicScanResponsePhotoIdentifierIdentifierFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicScanResponsePhotoIdentifierIdentifier {
	if (json == null) return json;
	return {
		'namespace': json['namespace'],
		'value': json['value'],
	};
}
export function CreateMagicScanResponsePhotoIdentifierIdentifierToJSON(value?: CreateMagicScanResponsePhotoIdentifierIdentifier | null): any {
	if (value == null) return value;
	return {
		'namespace': value.namespace,
		'value': value.value,
	};
}
