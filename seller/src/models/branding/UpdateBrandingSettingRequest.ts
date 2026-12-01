export interface UpdateBrandingSettingRequest {
	/** IANA zone drops and events are scheduled in; null = the seller's browser zone. */
	timezone?: string | null;
	notifyFollowers?: boolean;
	botQueue?: boolean;
	botCaptcha?: boolean;
	cartHoldMinutes?: number;
	leftovers?: UpdateBrandingSettingRequestLeftoversEnum;
}
export enum UpdateBrandingSettingRequestLeftoversEnum {
	Relist = 'relist',
	Close = 'close',
	WaitlistNext = 'waitlist_next'
}
export function UpdateBrandingSettingRequestFromJSON(json: any): UpdateBrandingSettingRequest {
	return UpdateBrandingSettingRequestFromJSONTyped(json, false);
}
export function UpdateBrandingSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBrandingSettingRequest {
	if (json == null) return json;
	return {
		'timezone': json['timezone'] ?? undefined,
		'notifyFollowers': json['notifyFollowers'] ?? undefined,
		'botQueue': json['botQueue'] ?? undefined,
		'botCaptcha': json['botCaptcha'] ?? undefined,
		'cartHoldMinutes': json['cartHoldMinutes'] ?? undefined,
		'leftovers': json['leftovers'] ?? undefined,
	};
}
export function UpdateBrandingSettingRequestToJSON(value?: UpdateBrandingSettingRequest | null): any {
	if (value == null) return value;
	return {
		'timezone': value.timezone,
		'notifyFollowers': value.notifyFollowers,
		'botQueue': value.botQueue,
		'botCaptcha': value.botCaptcha,
		'cartHoldMinutes': value.cartHoldMinutes,
		'leftovers': value.leftovers,
	};
}
