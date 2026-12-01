export interface GetStorefrontBrandKitResponseDataKitVoice {
	tone?: GetStorefrontBrandKitResponseDataKitVoiceToneEnum;
	/** Words and phrases the store likes to say ("pre-loved", "curated in Leeds"). */
	use: Array<string>;
	/** Words the store never says ("cheap", "bargain"). */
	avoid: Array<string>;
	/** How the store signs off a message ("Thanks for shopping small, Ana"). */
	signOff?: string | null;
}
export enum GetStorefrontBrandKitResponseDataKitVoiceToneEnum {
	Minimal = 'minimal',
	Friendly = 'friendly',
	Professional = 'professional',
	Playful = 'playful'
}
export function GetStorefrontBrandKitResponseDataKitVoiceFromJSON(json: any): GetStorefrontBrandKitResponseDataKitVoice {
	return GetStorefrontBrandKitResponseDataKitVoiceFromJSONTyped(json, false);
}
export function GetStorefrontBrandKitResponseDataKitVoiceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontBrandKitResponseDataKitVoice {
	if (json == null) return json;
	return {
		'tone': json['tone'] ?? undefined,
		'use': json['use'],
		'avoid': json['avoid'],
		'signOff': json['signOff'] ?? undefined,
	};
}
export function GetStorefrontBrandKitResponseDataKitVoiceToJSON(value?: GetStorefrontBrandKitResponseDataKitVoice | null): any {
	if (value == null) return value;
	return {
		'tone': value.tone,
		'use': value.use,
		'avoid': value.avoid,
		'signOff': value.signOff,
	};
}
