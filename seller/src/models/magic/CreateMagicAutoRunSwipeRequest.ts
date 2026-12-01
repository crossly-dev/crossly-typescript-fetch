export interface CreateMagicAutoRunSwipeRequest {
	acceptedKeys?: Array<string>;
	rejectedKeys?: Array<string>;
	itemRef?: string;
}
export function CreateMagicAutoRunSwipeRequestFromJSON(json: any): CreateMagicAutoRunSwipeRequest {
	return CreateMagicAutoRunSwipeRequestFromJSONTyped(json, false);
}
export function CreateMagicAutoRunSwipeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicAutoRunSwipeRequest {
	if (json == null) return json;
	return {
		'acceptedKeys': json['acceptedKeys'] ?? undefined,
		'rejectedKeys': json['rejectedKeys'] ?? undefined,
		'itemRef': json['itemRef'] ?? undefined,
	};
}
export function CreateMagicAutoRunSwipeRequestToJSON(value?: CreateMagicAutoRunSwipeRequest | null): any {
	if (value == null) return value;
	return {
		'acceptedKeys': value.acceptedKeys,
		'rejectedKeys': value.rejectedKeys,
		'itemRef': value.itemRef,
	};
}
