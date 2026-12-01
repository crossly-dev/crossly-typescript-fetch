export interface CreateSandboxSimulateOrderCancelledResponse {
	outcome: string;
	source: CreateSandboxSimulateOrderCancelledResponseSourceEnum;
}
export enum CreateSandboxSimulateOrderCancelledResponseSourceEnum {
	Seller = 'seller',
	Recorded = 'recorded'
}
export function CreateSandboxSimulateOrderCancelledResponseFromJSON(json: any): CreateSandboxSimulateOrderCancelledResponse {
	return CreateSandboxSimulateOrderCancelledResponseFromJSONTyped(json, false);
}
export function CreateSandboxSimulateOrderCancelledResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateOrderCancelledResponse {
	if (json == null) return json;
	return {
		'outcome': json['outcome'],
		'source': json['source'],
	};
}
export function CreateSandboxSimulateOrderCancelledResponseToJSON(value?: CreateSandboxSimulateOrderCancelledResponse | null): any {
	if (value == null) return value;
	return {
		'outcome': value.outcome,
		'source': value.source,
	};
}
