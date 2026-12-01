export interface GetWorldConventionManageResponseConvention {
	id: string;
	title: string;
	description?: string | null;
	status: GetWorldConventionManageResponseConventionStatusEnum;
	startsAt: string;
	endsAt: string;
	opensHour: number;
	closesHour: number;
	timezone: string;
	theme: string;
	bookingMode: string;
	revenueShareBps: number;
	sellerEventId?: string | null;
	floorPlanVersion: number;
}
export enum GetWorldConventionManageResponseConventionStatusEnum {
	Draft = 'draft',
	Live = 'live',
	Cancelled = 'cancelled',
	Open = 'open',
	Ended = 'ended'
}
export function GetWorldConventionManageResponseConventionFromJSON(json: any): GetWorldConventionManageResponseConvention {
	return GetWorldConventionManageResponseConventionFromJSONTyped(json, false);
}
export function GetWorldConventionManageResponseConventionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionManageResponseConvention {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'description': json['description'] ?? undefined,
		'status': json['status'],
		'startsAt': json['startsAt'],
		'endsAt': json['endsAt'],
		'opensHour': json['opensHour'],
		'closesHour': json['closesHour'],
		'timezone': json['timezone'],
		'theme': json['theme'],
		'bookingMode': json['bookingMode'],
		'revenueShareBps': json['revenueShareBps'],
		'sellerEventId': json['sellerEventId'] ?? undefined,
		'floorPlanVersion': json['floorPlanVersion'],
	};
}
export function GetWorldConventionManageResponseConventionToJSON(value?: GetWorldConventionManageResponseConvention | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'description': value.description,
		'status': value.status,
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'opensHour': value.opensHour,
		'closesHour': value.closesHour,
		'timezone': value.timezone,
		'theme': value.theme,
		'bookingMode': value.bookingMode,
		'revenueShareBps': value.revenueShareBps,
		'sellerEventId': value.sellerEventId,
		'floorPlanVersion': value.floorPlanVersion,
	};
}
