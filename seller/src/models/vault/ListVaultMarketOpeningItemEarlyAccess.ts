import { exists } from '../../runtime.ts';
import { ListVaultMarketOpeningItemEarlyAccessYou, ListVaultMarketOpeningItemEarlyAccessYouFromJSON, ListVaultMarketOpeningItemEarlyAccessYouToJSON } from './ListVaultMarketOpeningItemEarlyAccessYou.ts';
/** Just opened: Crossly One members trade first; when everyone (and you) can. Null outside that window. */
export interface ListVaultMarketOpeningItemEarlyAccess {
	openedAt: string;
	everyoneFrom?: string | null;
	you?: ListVaultMarketOpeningItemEarlyAccessYou | null;
}
export function ListVaultMarketOpeningItemEarlyAccessFromJSON(json: any): ListVaultMarketOpeningItemEarlyAccess {
	return ListVaultMarketOpeningItemEarlyAccessFromJSONTyped(json, false);
}
export function ListVaultMarketOpeningItemEarlyAccessFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOpeningItemEarlyAccess {
	if (json == null) return json;
	return {
		'openedAt': json['openedAt'],
		'everyoneFrom': json['everyoneFrom'] ?? undefined,
		'you': !exists(json, 'you') ? undefined : ListVaultMarketOpeningItemEarlyAccessYouFromJSON(json['you']),
	};
}
export function ListVaultMarketOpeningItemEarlyAccessToJSON(value?: ListVaultMarketOpeningItemEarlyAccess | null): any {
	if (value == null) return value;
	return {
		'openedAt': value.openedAt,
		'everyoneFrom': value.everyoneFrom,
		'you': ListVaultMarketOpeningItemEarlyAccessYouToJSON(value.you),
	};
}
