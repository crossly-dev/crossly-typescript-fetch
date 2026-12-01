export interface CreateBrandingEventCheckInResponseData {
	ticketId: string;
	tier?: string | null;
	checkedInAt: string;
}
export function CreateBrandingEventCheckInResponseDataFromJSON(json: any): CreateBrandingEventCheckInResponseData {
	return CreateBrandingEventCheckInResponseDataFromJSONTyped(json, false);
}
export function CreateBrandingEventCheckInResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingEventCheckInResponseData {
	if (json == null) return json;
	return {
		'ticketId': json['ticketId'],
		'tier': json['tier'] ?? undefined,
		'checkedInAt': json['checkedInAt'],
	};
}
export function CreateBrandingEventCheckInResponseDataToJSON(value?: CreateBrandingEventCheckInResponseData | null): any {
	if (value == null) return value;
	return {
		'ticketId': value.ticketId,
		'tier': value.tier,
		'checkedInAt': value.checkedInAt,
	};
}
