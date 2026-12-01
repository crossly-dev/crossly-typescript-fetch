import { exists } from '../../runtime.ts';
import { GetBuyerEventResponseDataHost, GetBuyerEventResponseDataHostFromJSON, GetBuyerEventResponseDataHostToJSON } from './GetBuyerEventResponseDataHost.ts';
export interface ListBuyerEventsItem {
	slug: string;
	kind: string;
	title: string;
	coverImageUrl?: string | null;
	startsAt: string;
	endsAt?: string | null;
	phase: ListBuyerEventsItemPhaseEnum;
	locationType: string;
	goingCount: number;
	host?: GetBuyerEventResponseDataHost | null;
}
export enum ListBuyerEventsItemPhaseEnum {
	Live = 'live',
	Upcoming = 'upcoming',
	Ended = 'ended'
}
export function ListBuyerEventsItemFromJSON(json: any): ListBuyerEventsItem {
	return ListBuyerEventsItemFromJSONTyped(json, false);
}
export function ListBuyerEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerEventsItem {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'kind': json['kind'],
		'title': json['title'],
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'startsAt': json['startsAt'],
		'endsAt': json['endsAt'] ?? undefined,
		'phase': json['phase'],
		'locationType': json['locationType'],
		'goingCount': json['goingCount'],
		'host': !exists(json, 'host') ? undefined : GetBuyerEventResponseDataHostFromJSON(json['host']),
	};
}
export function ListBuyerEventsItemToJSON(value?: ListBuyerEventsItem | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'kind': value.kind,
		'title': value.title,
		'coverImageUrl': value.coverImageUrl,
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'phase': value.phase,
		'locationType': value.locationType,
		'goingCount': value.goingCount,
		'host': GetBuyerEventResponseDataHostToJSON(value.host),
	};
}
