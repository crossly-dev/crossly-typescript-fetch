import { GetWorldHomePlaceableResponseDataItemsRef, GetWorldHomePlaceableResponseDataItemsRefFromJSON, GetWorldHomePlaceableResponseDataItemsRefToJSON } from './GetWorldHomePlaceableResponseDataItemsRef.ts';
export interface CreateWorldHomeAskRequest {
	ref: GetWorldHomePlaceableResponseDataItemsRef;
}
export function CreateWorldHomeAskRequestFromJSON(json: any): CreateWorldHomeAskRequest {
	return CreateWorldHomeAskRequestFromJSONTyped(json, false);
}
export function CreateWorldHomeAskRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldHomeAskRequest {
	if (json == null) return json;
	return {
		'ref': GetWorldHomePlaceableResponseDataItemsRefFromJSON(json['ref']),
	};
}
export function CreateWorldHomeAskRequestToJSON(value?: CreateWorldHomeAskRequest | null): any {
	if (value == null) return value;
	return {
		'ref': GetWorldHomePlaceableResponseDataItemsRefToJSON(value.ref),
	};
}
