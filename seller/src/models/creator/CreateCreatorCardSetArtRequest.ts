export interface CreateCreatorCardSetArtRequest {
	pngBase64: string;
}
export function CreateCreatorCardSetArtRequestFromJSON(json: any): CreateCreatorCardSetArtRequest {
	return CreateCreatorCardSetArtRequestFromJSONTyped(json, false);
}
export function CreateCreatorCardSetArtRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorCardSetArtRequest {
	if (json == null) return json;
	return {
		'pngBase64': json['pngBase64'],
	};
}
export function CreateCreatorCardSetArtRequestToJSON(value?: CreateCreatorCardSetArtRequest | null): any {
	if (value == null) return value;
	return {
		'pngBase64': value.pngBase64,
	};
}
