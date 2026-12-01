import { exists } from '../../runtime.ts';
import { GetBuyerEventResponseDataHostStore, GetBuyerEventResponseDataHostStoreFromJSON, GetBuyerEventResponseDataHostStoreToJSON } from './GetBuyerEventResponseDataHostStore.ts';
export interface GetBuyerEventResponseDataHost {
	username?: string | null;
	displayName: string;
	avatarUrl?: string | null;
	store?: GetBuyerEventResponseDataHostStore | null;
}
export function GetBuyerEventResponseDataHostFromJSON(json: any): GetBuyerEventResponseDataHost {
	return GetBuyerEventResponseDataHostFromJSONTyped(json, false);
}
export function GetBuyerEventResponseDataHostFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerEventResponseDataHost {
	if (json == null) return json;
	return {
		'username': json['username'] ?? undefined,
		'displayName': json['displayName'],
		'avatarUrl': json['avatarUrl'] ?? undefined,
		'store': !exists(json, 'store') ? undefined : GetBuyerEventResponseDataHostStoreFromJSON(json['store']),
	};
}
export function GetBuyerEventResponseDataHostToJSON(value?: GetBuyerEventResponseDataHost | null): any {
	if (value == null) return value;
	return {
		'username': value.username,
		'displayName': value.displayName,
		'avatarUrl': value.avatarUrl,
		'store': GetBuyerEventResponseDataHostStoreToJSON(value.store),
	};
}
