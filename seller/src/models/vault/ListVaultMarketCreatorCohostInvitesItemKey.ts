export interface ListVaultMarketCreatorCohostInvitesItemKey {
	id: string;
	slug: string;
	title: string;
	status: ListVaultMarketCreatorCohostInvitesItemKeyStatusEnum;
	bookKey: string;
	opensAt?: string | null;
	liveStreamId?: string | null;
	openingHref: string;
	showHref?: string | null;
}
export enum ListVaultMarketCreatorCohostInvitesItemKeyStatusEnum {
	Live = 'live',
	Cancelled = 'cancelled',
	Opening = 'opening',
	Planned = 'planned',
	Inviting = 'inviting'
}
export function ListVaultMarketCreatorCohostInvitesItemKeyFromJSON(json: any): ListVaultMarketCreatorCohostInvitesItemKey {
	return ListVaultMarketCreatorCohostInvitesItemKeyFromJSONTyped(json, false);
}
export function ListVaultMarketCreatorCohostInvitesItemKeyFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketCreatorCohostInvitesItemKey {
	if (json == null) return json;
	return {
		'id': json['id'],
		'slug': json['slug'],
		'title': json['title'],
		'status': json['status'],
		'bookKey': json['bookKey'],
		'opensAt': json['opensAt'] ?? undefined,
		'liveStreamId': json['liveStreamId'] ?? undefined,
		'openingHref': json['openingHref'],
		'showHref': json['showHref'] ?? undefined,
	};
}
export function ListVaultMarketCreatorCohostInvitesItemKeyToJSON(value?: ListVaultMarketCreatorCohostInvitesItemKey | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'slug': value.slug,
		'title': value.title,
		'status': value.status,
		'bookKey': value.bookKey,
		'opensAt': value.opensAt,
		'liveStreamId': value.liveStreamId,
		'openingHref': value.openingHref,
		'showHref': value.showHref,
	};
}
