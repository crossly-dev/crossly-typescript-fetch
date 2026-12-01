import { GetMainStageResponseLiveLineup, GetMainStageResponseLiveLineupFromJSON, GetMainStageResponseLiveLineupToJSON } from './GetMainStageResponseLiveLineup.ts';
export interface ListMainStageEventsItem {
	id: string;
	title: string;
	kind: ListMainStageEventsItemKindEnum;
	about?: string | null;
	startsAt: string;
	endsAt: string;
	cancelledAt?: string | null;
	lineup: Array<GetMainStageResponseLiveLineup>;
	/** The festival this show is part of, if any. */
	festivalId?: string | null;
}
export enum ListMainStageEventsItemKindEnum {
	BrandLaunch = 'brand_launch',
	CreatorMeetup = 'creator_meetup',
	Festival = 'festival',
	Talk = 'talk',
	LiveSale = 'live_sale'
}
export function ListMainStageEventsItemFromJSON(json: any): ListMainStageEventsItem {
	return ListMainStageEventsItemFromJSONTyped(json, false);
}
export function ListMainStageEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMainStageEventsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'kind': json['kind'],
		'about': json['about'] ?? undefined,
		'startsAt': json['startsAt'],
		'endsAt': json['endsAt'],
		'cancelledAt': json['cancelledAt'] ?? undefined,
		'lineup': ((json['lineup'] as Array<any>).map(GetMainStageResponseLiveLineupFromJSON)),
		'festivalId': json['festivalId'] ?? undefined,
	};
}
export function ListMainStageEventsItemToJSON(value?: ListMainStageEventsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'kind': value.kind,
		'about': value.about,
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'cancelledAt': value.cancelledAt,
		'lineup': ((value.lineup as Array<any>).map(GetMainStageResponseLiveLineupToJSON)),
		'festivalId': value.festivalId,
	};
}
