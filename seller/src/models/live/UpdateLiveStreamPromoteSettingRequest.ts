export interface UpdateLiveStreamPromoteSettingRequest {
	story?: boolean;
	push?: boolean;
	email?: boolean;
	shareCard?: boolean;
	emailLookbookId?: string | null;
	emailFooterAddress?: string | null;
}
export function UpdateLiveStreamPromoteSettingRequestFromJSON(json: any): UpdateLiveStreamPromoteSettingRequest {
	return UpdateLiveStreamPromoteSettingRequestFromJSONTyped(json, false);
}
export function UpdateLiveStreamPromoteSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLiveStreamPromoteSettingRequest {
	if (json == null) return json;
	return {
		'story': json['story'] ?? undefined,
		'push': json['push'] ?? undefined,
		'email': json['email'] ?? undefined,
		'shareCard': json['shareCard'] ?? undefined,
		'emailLookbookId': json['emailLookbookId'] ?? undefined,
		'emailFooterAddress': json['emailFooterAddress'] ?? undefined,
	};
}
export function UpdateLiveStreamPromoteSettingRequestToJSON(value?: UpdateLiveStreamPromoteSettingRequest | null): any {
	if (value == null) return value;
	return {
		'story': value.story,
		'push': value.push,
		'email': value.email,
		'shareCard': value.shareCard,
		'emailLookbookId': value.emailLookbookId,
		'emailFooterAddress': value.emailFooterAddress,
	};
}
