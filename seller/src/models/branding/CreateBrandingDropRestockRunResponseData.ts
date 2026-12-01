export interface CreateBrandingDropRestockRunResponseData {
	dropId: string;
	groupBuyId: string;
	linkToken?: string | null;
	/** The buyer link to share (link-only pool). */
	sharePath: string;
	goal: number;
	closesAt: string;
	priorityUntil: string;
	entrantsNotified: number;
}
export function CreateBrandingDropRestockRunResponseDataFromJSON(json: any): CreateBrandingDropRestockRunResponseData {
	return CreateBrandingDropRestockRunResponseDataFromJSONTyped(json, false);
}
export function CreateBrandingDropRestockRunResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropRestockRunResponseData {
	if (json == null) return json;
	return {
		'dropId': json['dropId'],
		'groupBuyId': json['groupBuyId'],
		'linkToken': json['linkToken'] ?? undefined,
		'sharePath': json['sharePath'],
		'goal': json['goal'],
		'closesAt': json['closesAt'],
		'priorityUntil': json['priorityUntil'],
		'entrantsNotified': json['entrantsNotified'],
	};
}
export function CreateBrandingDropRestockRunResponseDataToJSON(value?: CreateBrandingDropRestockRunResponseData | null): any {
	if (value == null) return value;
	return {
		'dropId': value.dropId,
		'groupBuyId': value.groupBuyId,
		'linkToken': value.linkToken,
		'sharePath': value.sharePath,
		'goal': value.goal,
		'closesAt': value.closesAt,
		'priorityUntil': value.priorityUntil,
		'entrantsNotified': value.entrantsNotified,
	};
}
