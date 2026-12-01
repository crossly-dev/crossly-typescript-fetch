import { exists } from '../../runtime.ts';
import { GetWorldAvatarNftBadgeResponseBadge, GetWorldAvatarNftBadgeResponseBadgeFromJSON, GetWorldAvatarNftBadgeResponseBadgeToJSON } from './GetWorldAvatarNftBadgeResponseBadge.ts';
export interface GetWorldAvatarNftBadgeResponse {
	badge?: GetWorldAvatarNftBadgeResponseBadge | null;
}
export function GetWorldAvatarNftBadgeResponseFromJSON(json: any): GetWorldAvatarNftBadgeResponse {
	return GetWorldAvatarNftBadgeResponseFromJSONTyped(json, false);
}
export function GetWorldAvatarNftBadgeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarNftBadgeResponse {
	if (json == null) return json;
	return {
		'badge': !exists(json, 'badge') ? undefined : GetWorldAvatarNftBadgeResponseBadgeFromJSON(json['badge']),
	};
}
export function GetWorldAvatarNftBadgeResponseToJSON(value?: GetWorldAvatarNftBadgeResponse | null): any {
	if (value == null) return value;
	return {
		'badge': GetWorldAvatarNftBadgeResponseBadgeToJSON(value.badge),
	};
}
