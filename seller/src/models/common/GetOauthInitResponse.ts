export interface GetOauthInitResponse {
	url?: string;
	oneShot?: boolean;
	status?: string;
	/** Where the keys go: a v1 route (cardnexus) or the dashboard's connect dialog. */
	connectWith?: string;
	docsUrl?: string;
	message?: string;
}
export function GetOauthInitResponseFromJSON(json: any): GetOauthInitResponse {
	return GetOauthInitResponseFromJSONTyped(json, false);
}
export function GetOauthInitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOauthInitResponse {
	if (json == null) return json;
	return {
		'url': json['url'] ?? undefined,
		'oneShot': json['oneShot'] ?? undefined,
		'status': json['status'] ?? undefined,
		'connectWith': json['connectWith'] ?? undefined,
		'docsUrl': json['docsUrl'] ?? undefined,
		'message': json['message'] ?? undefined,
	};
}
export function GetOauthInitResponseToJSON(value?: GetOauthInitResponse | null): any {
	if (value == null) return value;
	return {
		'url': value.url,
		'oneShot': value.oneShot,
		'status': value.status,
		'connectWith': value.connectWith,
		'docsUrl': value.docsUrl,
		'message': value.message,
	};
}
