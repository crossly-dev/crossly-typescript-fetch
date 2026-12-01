import { exists } from '../../runtime.ts';
import { UpdateBulkBatchRequestOptions, UpdateBulkBatchRequestOptionsFromJSON, UpdateBulkBatchRequestOptionsToJSON } from './UpdateBulkBatchRequestOptions.ts';
export interface UpdateBulkBatchRequest {
	preset?: string;
	identifyRoute?: UpdateBulkBatchRequestIdentifyRouteEnum;
	destinations?: Array<string>;
	options?: UpdateBulkBatchRequestOptions;
	/** 'identify' = capture is done. Going back to 'capture' adds more items. */
	stage?: UpdateBulkBatchRequestStageEnum;
}
export enum UpdateBulkBatchRequestIdentifyRouteEnum {
	Magic = 'magic',
	Market = 'market',
	Auto = 'auto'
}/**
*/
export enum UpdateBulkBatchRequestStageEnum {
	Identify = 'identify',
	Review = 'review',
	Capture = 'capture'
}
export function UpdateBulkBatchRequestFromJSON(json: any): UpdateBulkBatchRequest {
	return UpdateBulkBatchRequestFromJSONTyped(json, false);
}
export function UpdateBulkBatchRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBulkBatchRequest {
	if (json == null) return json;
	return {
		'preset': json['preset'] ?? undefined,
		'identifyRoute': json['identifyRoute'] ?? undefined,
		'destinations': json['destinations'] ?? undefined,
		'options': !exists(json, 'options') ? undefined : UpdateBulkBatchRequestOptionsFromJSON(json['options']),
		'stage': json['stage'] ?? undefined,
	};
}
export function UpdateBulkBatchRequestToJSON(value?: UpdateBulkBatchRequest | null): any {
	if (value == null) return value;
	return {
		'preset': value.preset,
		'identifyRoute': value.identifyRoute,
		'destinations': value.destinations,
		'options': UpdateBulkBatchRequestOptionsToJSON(value.options),
		'stage': value.stage,
	};
}
