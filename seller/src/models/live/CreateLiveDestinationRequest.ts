export interface CreateLiveDestinationRequest {
	platform: CreateLiveDestinationRequestPlatformEnum;
	streamKey: string;
	label?: string;
	rtmpUrl?: string;
	enabled?: boolean;
}
export enum CreateLiveDestinationRequestPlatformEnum {
	Custom = 'custom',
	Facebook = 'facebook',
	Instagram = 'instagram',
	Tiktok = 'tiktok',
	Youtube = 'youtube'
}
export function CreateLiveDestinationRequestFromJSON(json: any): CreateLiveDestinationRequest {
	return CreateLiveDestinationRequestFromJSONTyped(json, false);
}
export function CreateLiveDestinationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveDestinationRequest {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'streamKey': json['streamKey'],
		'label': json['label'] ?? undefined,
		'rtmpUrl': json['rtmpUrl'] ?? undefined,
		'enabled': json['enabled'] ?? undefined,
	};
}
export function CreateLiveDestinationRequestToJSON(value?: CreateLiveDestinationRequest | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'streamKey': value.streamKey,
		'label': value.label,
		'rtmpUrl': value.rtmpUrl,
		'enabled': value.enabled,
	};
}
