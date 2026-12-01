import { GetMainStageResponseLiveLineup, GetMainStageResponseLiveLineupFromJSON, GetMainStageResponseLiveLineupToJSON } from './GetMainStageResponseLiveLineup.ts';
export interface GetMainStageResponseLive {
	id: string;
	title: string;
	kind: GetMainStageResponseLiveKindEnum;
	about?: string | null;
	startsAt: string;
	endsAt: string;
	cancelledAt?: string | null;
	lineup: Array<GetMainStageResponseLiveLineup>;
	/** The festival this show is part of, if any. */
	festivalId?: string | null;
}
export enum GetMainStageResponseLiveKindEnum {
	BrandLaunch = 'brand_launch',
	CreatorMeetup = 'creator_meetup',
	Festival = 'festival',
	Talk = 'talk',
	LiveSale = 'live_sale'
}
export function GetMainStageResponseLiveFromJSON(json: any): GetMainStageResponseLive {
	return GetMainStageResponseLiveFromJSONTyped(json, false);
}
export function GetMainStageResponseLiveFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMainStageResponseLive {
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
export function GetMainStageResponseLiveToJSON(value?: GetMainStageResponseLive | null): any {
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
