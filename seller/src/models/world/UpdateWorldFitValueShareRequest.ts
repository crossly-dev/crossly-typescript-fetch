export interface UpdateWorldFitValueShareRequest {
	share: boolean;
}
export function UpdateWorldFitValueShareRequestFromJSON(json: any): UpdateWorldFitValueShareRequest {
	return UpdateWorldFitValueShareRequestFromJSONTyped(json, false);
}
export function UpdateWorldFitValueShareRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldFitValueShareRequest {
	if (json == null) return json;
	return {
		'share': json['share'],
	};
}
export function UpdateWorldFitValueShareRequestToJSON(value?: UpdateWorldFitValueShareRequest | null): any {
	if (value == null) return value;
	return {
		'share': value.share,
	};
}
