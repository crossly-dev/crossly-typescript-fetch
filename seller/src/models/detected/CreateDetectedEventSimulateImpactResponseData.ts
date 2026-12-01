import { CreateDetectedEventSimulateImpactResponseDataItems, CreateDetectedEventSimulateImpactResponseDataItemsFromJSON, CreateDetectedEventSimulateImpactResponseDataItemsToJSON } from './CreateDetectedEventSimulateImpactResponseDataItems.ts';
export interface CreateDetectedEventSimulateImpactResponseData {
	since: string;
	scanned: number;
	changed: number;
	/** More events exist in the window than were scanned. */
	truncated: boolean;
	items: Array<CreateDetectedEventSimulateImpactResponseDataItems>;
}
export function CreateDetectedEventSimulateImpactResponseDataFromJSON(json: any): CreateDetectedEventSimulateImpactResponseData {
	return CreateDetectedEventSimulateImpactResponseDataFromJSONTyped(json, false);
}
export function CreateDetectedEventSimulateImpactResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateImpactResponseData {
	if (json == null) return json;
	return {
		'since': json['since'],
		'scanned': json['scanned'],
		'changed': json['changed'],
		'truncated': json['truncated'],
		'items': ((json['items'] as Array<any>).map(CreateDetectedEventSimulateImpactResponseDataItemsFromJSON)),
	};
}
export function CreateDetectedEventSimulateImpactResponseDataToJSON(value?: CreateDetectedEventSimulateImpactResponseData | null): any {
	if (value == null) return value;
	return {
		'since': value.since,
		'scanned': value.scanned,
		'changed': value.changed,
		'truncated': value.truncated,
		'items': ((value.items as Array<any>).map(CreateDetectedEventSimulateImpactResponseDataItemsToJSON)),
	};
}
