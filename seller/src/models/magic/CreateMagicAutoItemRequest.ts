export interface CreateMagicAutoItemRequest {
	imageUrls: Array<string>;
	hint?: string;
	itemRef?: string;
	mode?: CreateMagicAutoItemRequestModeEnum;
}
export enum CreateMagicAutoItemRequestModeEnum {
	Auto = 'auto',
	ReviewAll = 'review_all'
}
export function CreateMagicAutoItemRequestFromJSON(json: any): CreateMagicAutoItemRequest {
	return CreateMagicAutoItemRequestFromJSONTyped(json, false);
}
export function CreateMagicAutoItemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicAutoItemRequest {
	if (json == null) return json;
	return {
		'imageUrls': json['imageUrls'],
		'hint': json['hint'] ?? undefined,
		'itemRef': json['itemRef'] ?? undefined,
		'mode': json['mode'] ?? undefined,
	};
}
export function CreateMagicAutoItemRequestToJSON(value?: CreateMagicAutoItemRequest | null): any {
	if (value == null) return value;
	return {
		'imageUrls': value.imageUrls,
		'hint': value.hint,
		'itemRef': value.itemRef,
		'mode': value.mode,
	};
}
