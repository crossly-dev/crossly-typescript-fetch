export interface GetCreatorImportResponseDataResultPreview {
	index: number;
	name: string;
	format: GetCreatorImportResponseDataResultPreviewFormatEnum;
	/** Whole COSM, when priced. */
	priceCosm?: number | null;
	/** A file inside the upload to show as a thumbnail. */
	thumb?: string | null;
	issues: number;
}
export enum GetCreatorImportResponseDataResultPreviewFormatEnum {
	CardSet = 'card_set',
	Wearable = 'wearable',
	Model = 'model',
	Decor = 'decor',
	Interactive = 'interactive',
	CardGame = 'card_game'
}
export function GetCreatorImportResponseDataResultPreviewFromJSON(json: any): GetCreatorImportResponseDataResultPreview {
	return GetCreatorImportResponseDataResultPreviewFromJSONTyped(json, false);
}
export function GetCreatorImportResponseDataResultPreviewFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorImportResponseDataResultPreview {
	if (json == null) return json;
	return {
		'index': json['index'],
		'name': json['name'],
		'format': json['format'],
		'priceCosm': json['priceCosm'] ?? undefined,
		'thumb': json['thumb'] ?? undefined,
		'issues': json['issues'],
	};
}
export function GetCreatorImportResponseDataResultPreviewToJSON(value?: GetCreatorImportResponseDataResultPreview | null): any {
	if (value == null) return value;
	return {
		'index': value.index,
		'name': value.name,
		'format': value.format,
		'priceCosm': value.priceCosm,
		'thumb': value.thumb,
		'issues': value.issues,
	};
}
