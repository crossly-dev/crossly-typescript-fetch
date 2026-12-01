export interface CreateWeb3TokenRefreshResponse {
	refreshed: boolean;
	imageChanged: boolean;
}
export function CreateWeb3TokenRefreshResponseFromJSON(json: any): CreateWeb3TokenRefreshResponse {
	return CreateWeb3TokenRefreshResponseFromJSONTyped(json, false);
}
export function CreateWeb3TokenRefreshResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3TokenRefreshResponse {
	if (json == null) return json;
	return {
		'refreshed': json['refreshed'],
		'imageChanged': json['imageChanged'],
	};
}
export function CreateWeb3TokenRefreshResponseToJSON(value?: CreateWeb3TokenRefreshResponse | null): any {
	if (value == null) return value;
	return {
		'refreshed': value.refreshed,
		'imageChanged': value.imageChanged,
	};
}
