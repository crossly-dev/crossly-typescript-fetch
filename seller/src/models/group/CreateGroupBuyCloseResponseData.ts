export interface CreateGroupBuyCloseResponseData {
	outcome: CreateGroupBuyCloseResponseDataOutcomeEnum;
}
export enum CreateGroupBuyCloseResponseDataOutcomeEnum {
	Cancelled = 'cancelled',
	Released = 'released',
	Settled = 'settled',
	Extended = 'extended'
}
export function CreateGroupBuyCloseResponseDataFromJSON(json: any): CreateGroupBuyCloseResponseData {
	return CreateGroupBuyCloseResponseDataFromJSONTyped(json, false);
}
export function CreateGroupBuyCloseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyCloseResponseData {
	if (json == null) return json;
	return {
		'outcome': json['outcome'],
	};
}
export function CreateGroupBuyCloseResponseDataToJSON(value?: CreateGroupBuyCloseResponseData | null): any {
	if (value == null) return value;
	return {
		'outcome': value.outcome,
	};
}
