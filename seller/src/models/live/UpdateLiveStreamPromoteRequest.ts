/** The show's own promo toggles over the store's defaults (live-promote.ts). */
export interface UpdateLiveStreamPromoteRequest {
	story?: boolean | null;
	push?: boolean | null;
	email?: boolean | null;
	shareCard?: boolean | null;
}
export function UpdateLiveStreamPromoteRequestFromJSON(json: any): UpdateLiveStreamPromoteRequest {
	return UpdateLiveStreamPromoteRequestFromJSONTyped(json, false);
}
export function UpdateLiveStreamPromoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLiveStreamPromoteRequest {
	if (json == null) return json;
	return {
		'story': json['story'] ?? undefined,
		'push': json['push'] ?? undefined,
		'email': json['email'] ?? undefined,
		'shareCard': json['shareCard'] ?? undefined,
	};
}
export function UpdateLiveStreamPromoteRequestToJSON(value?: UpdateLiveStreamPromoteRequest | null): any {
	if (value == null) return value;
	return {
		'story': value.story,
		'push': value.push,
		'email': value.email,
		'shareCard': value.shareCard,
	};
}
