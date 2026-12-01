export interface UpdateLiveStreamRequest {
	title?: string;
	description?: string | null;
	coverImageUrl?: string | null;
	category?: string | null;
	scheduledAt?: string;
	connectionMethod?: UpdateLiveStreamRequestConnectionMethodEnum;
}
export enum UpdateLiveStreamRequestConnectionMethodEnum {
	Phone = 'phone',
	Browser = 'browser',
	Encoder = 'encoder'
}
export function UpdateLiveStreamRequestFromJSON(json: any): UpdateLiveStreamRequest {
	return UpdateLiveStreamRequestFromJSONTyped(json, false);
}
export function UpdateLiveStreamRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLiveStreamRequest {
	if (json == null) return json;
	return {
		'title': json['title'] ?? undefined,
		'description': json['description'] ?? undefined,
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'category': json['category'] ?? undefined,
		'scheduledAt': json['scheduledAt'] ?? undefined,
		'connectionMethod': json['connectionMethod'] ?? undefined,
	};
}
export function UpdateLiveStreamRequestToJSON(value?: UpdateLiveStreamRequest | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'description': value.description,
		'coverImageUrl': value.coverImageUrl,
		'category': value.category,
		'scheduledAt': value.scheduledAt,
		'connectionMethod': value.connectionMethod,
	};
}
