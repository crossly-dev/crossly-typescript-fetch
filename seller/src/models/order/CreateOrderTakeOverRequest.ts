export interface CreateOrderTakeOverRequest {
	mode?: CreateOrderTakeOverRequestModeEnum;
	confirm?: boolean;
	returnTo?: string;
}
export enum CreateOrderTakeOverRequestModeEnum {
	Full = 'full',
	Direct = 'direct'
}
export function CreateOrderTakeOverRequestFromJSON(json: any): CreateOrderTakeOverRequest {
	return CreateOrderTakeOverRequestFromJSONTyped(json, false);
}
export function CreateOrderTakeOverRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderTakeOverRequest {
	if (json == null) return json;
	return {
		'mode': json['mode'] ?? undefined,
		'confirm': json['confirm'] ?? undefined,
		'returnTo': json['returnTo'] ?? undefined,
	};
}
export function CreateOrderTakeOverRequestToJSON(value?: CreateOrderTakeOverRequest | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
		'confirm': value.confirm,
		'returnTo': value.returnTo,
	};
}
