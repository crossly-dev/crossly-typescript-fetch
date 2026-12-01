export interface UpdateStorefrontTradeSiteDraftRequest {
	design: any | null;
}
export function UpdateStorefrontTradeSiteDraftRequestFromJSON(json: any): UpdateStorefrontTradeSiteDraftRequest {
	return UpdateStorefrontTradeSiteDraftRequestFromJSONTyped(json, false);
}
export function UpdateStorefrontTradeSiteDraftRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontTradeSiteDraftRequest {
	if (json == null) return json;
	return {
		'design': json['design'],
	};
}
export function UpdateStorefrontTradeSiteDraftRequestToJSON(value?: UpdateStorefrontTradeSiteDraftRequest | null): any {
	if (value == null) return value;
	return {
		'design': value.design,
	};
}
