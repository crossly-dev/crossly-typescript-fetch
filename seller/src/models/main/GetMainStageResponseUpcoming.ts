export interface GetMainStageResponseUpcoming {
	id: string;
	title: string;
	kind: GetMainStageResponseUpcomingKindEnum;
	about?: string | null;
	startsAt: string;
	endsAt: string;
	cancelledAt?: string | null;
	lineup: Array<{ [key: string]: any; }>;
	/** The festival this show is part of, if any. */
	festivalId?: string | null;
}
export enum GetMainStageResponseUpcomingKindEnum {
	BrandLaunch = 'brand_launch',
	CreatorMeetup = 'creator_meetup',
	Festival = 'festival',
	Talk = 'talk',
	LiveSale = 'live_sale'
}
export function GetMainStageResponseUpcomingFromJSON(json: any): GetMainStageResponseUpcoming {
	return GetMainStageResponseUpcomingFromJSONTyped(json, false);
}
export function GetMainStageResponseUpcomingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMainStageResponseUpcoming {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'kind': json['kind'],
		'about': json['about'] ?? undefined,
		'startsAt': json['startsAt'],
		'endsAt': json['endsAt'],
		'cancelledAt': json['cancelledAt'] ?? undefined,
		'lineup': json['lineup'],
		'festivalId': json['festivalId'] ?? undefined,
	};
}
export function GetMainStageResponseUpcomingToJSON(value?: GetMainStageResponseUpcoming | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'kind': value.kind,
		'about': value.about,
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'cancelledAt': value.cancelledAt,
		'lineup': value.lineup,
		'festivalId': value.festivalId,
	};
}
