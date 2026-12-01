import { exists } from '../../runtime.ts';
import { NameSlug2, NameSlug2FromJSON, NameSlug2ToJSON } from '../common/NameSlug2.ts';
export interface ListWorldFriendsItem {
	userId: string;
	displayName?: string | null;
	room?: NameSlug2 | null;
	homeSlug?: string | null;
}
export function ListWorldFriendsItemFromJSON(json: any): ListWorldFriendsItem {
	return ListWorldFriendsItemFromJSONTyped(json, false);
}
export function ListWorldFriendsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldFriendsItem {
	if (json == null) return json;
	return {
		'userId': json['userId'],
		'displayName': json['displayName'] ?? undefined,
		'room': !exists(json, 'room') ? undefined : NameSlug2FromJSON(json['room']),
		'homeSlug': json['homeSlug'] ?? undefined,
	};
}
export function ListWorldFriendsItemToJSON(value?: ListWorldFriendsItem | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'displayName': value.displayName,
		'room': NameSlug2ToJSON(value.room),
		'homeSlug': value.homeSlug,
	};
}
