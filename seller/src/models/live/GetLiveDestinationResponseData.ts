import { LiveDestinationResponseData, LiveDestinationResponseDataFromJSON, LiveDestinationResponseDataToJSON } from '../common/LiveDestinationResponseData.ts';
export interface GetLiveDestinationResponseData {
	storefrontId?: string | null;
	/** false: this deployment's video provider cannot re-broadcast (the destinations still save). */
	supported: boolean;
	destinations: Array<LiveDestinationResponseData>;
}
export function GetLiveDestinationResponseDataFromJSON(json: any): GetLiveDestinationResponseData {
	return GetLiveDestinationResponseDataFromJSONTyped(json, false);
}
export function GetLiveDestinationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveDestinationResponseData {
	if (json == null) return json;
	return {
		'storefrontId': json['storefrontId'] ?? undefined,
		'supported': json['supported'],
		'destinations': ((json['destinations'] as Array<any>).map(LiveDestinationResponseDataFromJSON)),
	};
}
export function GetLiveDestinationResponseDataToJSON(value?: GetLiveDestinationResponseData | null): any {
	if (value == null) return value;
	return {
		'storefrontId': value.storefrontId,
		'supported': value.supported,
		'destinations': ((value.destinations as Array<any>).map(LiveDestinationResponseDataToJSON)),
	};
}
