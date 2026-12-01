export interface GetEmailEventPreviewResponseDataLinks {
	host: string;
	url: string;
}
export function GetEmailEventPreviewResponseDataLinksFromJSON(json: any): GetEmailEventPreviewResponseDataLinks {
	return GetEmailEventPreviewResponseDataLinksFromJSONTyped(json, false);
}
export function GetEmailEventPreviewResponseDataLinksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEmailEventPreviewResponseDataLinks {
	if (json == null) return json;
	return {
		'host': json['host'],
		'url': json['url'],
	};
}
export function GetEmailEventPreviewResponseDataLinksToJSON(value?: GetEmailEventPreviewResponseDataLinks | null): any {
	if (value == null) return value;
	return {
		'host': value.host,
		'url': value.url,
	};
}
