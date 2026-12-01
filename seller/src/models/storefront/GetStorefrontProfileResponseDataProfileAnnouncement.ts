export interface GetStorefrontProfileResponseDataProfileAnnouncement {
	enabled: boolean;
	text: string;
}
export function GetStorefrontProfileResponseDataProfileAnnouncementFromJSON(json: any): GetStorefrontProfileResponseDataProfileAnnouncement {
	return GetStorefrontProfileResponseDataProfileAnnouncementFromJSONTyped(json, false);
}
export function GetStorefrontProfileResponseDataProfileAnnouncementFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontProfileResponseDataProfileAnnouncement {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'text': json['text'],
	};
}
export function GetStorefrontProfileResponseDataProfileAnnouncementToJSON(value?: GetStorefrontProfileResponseDataProfileAnnouncement | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'text': value.text,
	};
}
