export interface GetDeveloperAppHealthResponseDataRecentFailures {
	at: string;
	route: string;
	httpStatus: number;
	code: string;
	/** True when you were the acting user: only then are message and correlation id shown. */
	yours: boolean;
	correlationId?: string | null;
	message?: string | null;
}
export function GetDeveloperAppHealthResponseDataRecentFailuresFromJSON(json: any): GetDeveloperAppHealthResponseDataRecentFailures {
	return GetDeveloperAppHealthResponseDataRecentFailuresFromJSONTyped(json, false);
}
export function GetDeveloperAppHealthResponseDataRecentFailuresFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppHealthResponseDataRecentFailures {
	if (json == null) return json;
	return {
		'at': json['at'],
		'route': json['route'],
		'httpStatus': json['httpStatus'],
		'code': json['code'],
		'yours': json['yours'],
		'correlationId': json['correlationId'] ?? undefined,
		'message': json['message'] ?? undefined,
	};
}
export function GetDeveloperAppHealthResponseDataRecentFailuresToJSON(value?: GetDeveloperAppHealthResponseDataRecentFailures | null): any {
	if (value == null) return value;
	return {
		'at': value.at,
		'route': value.route,
		'httpStatus': value.httpStatus,
		'code': value.code,
		'yours': value.yours,
		'correlationId': value.correlationId,
		'message': value.message,
	};
}
