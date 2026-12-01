export interface CreateWorldMarketBuyRequest {
	rail?: CreateWorldMarketBuyRequestRailEnum;
	/** A client-made id per attempt: resending it after 3-D Secure never charges twice. */
	attemptId?: string | null;
	showroomId?: string | null;
	autopay?: boolean;
}
export enum CreateWorldMarketBuyRequestRailEnum {
	Cash = 'cash',
	Cbx = 'cbx'
}
export function CreateWorldMarketBuyRequestFromJSON(json: any): CreateWorldMarketBuyRequest {
	return CreateWorldMarketBuyRequestFromJSONTyped(json, false);
}
export function CreateWorldMarketBuyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMarketBuyRequest {
	if (json == null) return json;
	return {
		'rail': json['rail'] ?? undefined,
		'attemptId': json['attemptId'] ?? undefined,
		'showroomId': json['showroomId'] ?? undefined,
		'autopay': json['autopay'] ?? undefined,
	};
}
export function CreateWorldMarketBuyRequestToJSON(value?: CreateWorldMarketBuyRequest | null): any {
	if (value == null) return value;
	return {
		'rail': value.rail,
		'attemptId': value.attemptId,
		'showroomId': value.showroomId,
		'autopay': value.autopay,
	};
}
