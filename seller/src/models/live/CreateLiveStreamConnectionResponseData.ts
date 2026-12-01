import { CreateLiveStreamConnectionResponseDataCapabilities, CreateLiveStreamConnectionResponseDataCapabilitiesFromJSON, CreateLiveStreamConnectionResponseDataCapabilitiesToJSON } from './CreateLiveStreamConnectionResponseDataCapabilities.ts';
export interface CreateLiveStreamConnectionResponseData {
	configured: boolean;
	provider: CreateLiveStreamConnectionResponseDataProviderEnum;
	capabilities: CreateLiveStreamConnectionResponseDataCapabilities;
	reason?: string | null;
	ingestUrl?: string | null;
	ingestKey?: string | null;
	ingestSrtUrl?: string | null;
	playbackUrl?: string | null;
	/** WHIP endpoint for publishing from a browser; null when the ingest has none. */
	whipUrl?: string | null;
}
export enum CreateLiveStreamConnectionResponseDataProviderEnum {
	None = 'none',
	Cloudflare = 'cloudflare',
	Mediamtx = 'mediamtx'
}
export function CreateLiveStreamConnectionResponseDataFromJSON(json: any): CreateLiveStreamConnectionResponseData {
	return CreateLiveStreamConnectionResponseDataFromJSONTyped(json, false);
}
export function CreateLiveStreamConnectionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveStreamConnectionResponseData {
	if (json == null) return json;
	return {
		'configured': json['configured'],
		'provider': json['provider'],
		'capabilities': CreateLiveStreamConnectionResponseDataCapabilitiesFromJSON(json['capabilities']),
		'reason': json['reason'] ?? undefined,
		'ingestUrl': json['ingestUrl'] ?? undefined,
		'ingestKey': json['ingestKey'] ?? undefined,
		'ingestSrtUrl': json['ingestSrtUrl'] ?? undefined,
		'playbackUrl': json['playbackUrl'] ?? undefined,
		'whipUrl': json['whipUrl'] ?? undefined,
	};
}
export function CreateLiveStreamConnectionResponseDataToJSON(value?: CreateLiveStreamConnectionResponseData | null): any {
	if (value == null) return value;
	return {
		'configured': value.configured,
		'provider': value.provider,
		'capabilities': CreateLiveStreamConnectionResponseDataCapabilitiesToJSON(value.capabilities),
		'reason': value.reason,
		'ingestUrl': value.ingestUrl,
		'ingestKey': value.ingestKey,
		'ingestSrtUrl': value.ingestSrtUrl,
		'playbackUrl': value.playbackUrl,
		'whipUrl': value.whipUrl,
	};
}
