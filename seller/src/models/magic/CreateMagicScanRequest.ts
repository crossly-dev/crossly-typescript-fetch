export interface CreateMagicScanRequest {
	imageUrls?: Array<string>;
	hint?: string;
	matchMode?: CreateMagicScanRequestMatchModeEnum;
	imageUrl?: string;
}
export enum CreateMagicScanRequestMatchModeEnum {
	Off = 'off',
	Auto = 'auto',
	ReviewAll = 'review_all'
}
export function CreateMagicScanRequestFromJSON(json: any): CreateMagicScanRequest {
	return CreateMagicScanRequestFromJSONTyped(json, false);
}
export function CreateMagicScanRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicScanRequest {
	if (json == null) return json;
	return {
		'imageUrls': json['imageUrls'] ?? undefined,
		'hint': json['hint'] ?? undefined,
		'matchMode': json['matchMode'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
	};
}
export function CreateMagicScanRequestToJSON(value?: CreateMagicScanRequest | null): any {
	if (value == null) return value;
	return {
		'imageUrls': value.imageUrls,
		'hint': value.hint,
		'matchMode': value.matchMode,
		'imageUrl': value.imageUrl,
	};
}
