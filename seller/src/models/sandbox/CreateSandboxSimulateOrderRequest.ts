import { exists } from '../../runtime.ts';
import { CreateSandboxSimulateOrderRequestBuyer, CreateSandboxSimulateOrderRequestBuyerFromJSON, CreateSandboxSimulateOrderRequestBuyerToJSON } from './CreateSandboxSimulateOrderRequestBuyer.ts';
import { CreateSandboxSimulateOrderRequestLines, CreateSandboxSimulateOrderRequestLinesFromJSON, CreateSandboxSimulateOrderRequestLinesToJSON } from './CreateSandboxSimulateOrderRequestLines.ts';
export interface CreateSandboxSimulateOrderRequest {
	lines: Array<CreateSandboxSimulateOrderRequestLines>;
	platform?: string;
	address?: CreateSandboxSimulateOrderRequestAddressEnum;
	buyer?: CreateSandboxSimulateOrderRequestBuyer;
	shippingCharged?: number;
}
export enum CreateSandboxSimulateOrderRequestAddressEnum {
	Inline = 'inline',
	Delayed = 'delayed'
}
export function CreateSandboxSimulateOrderRequestFromJSON(json: any): CreateSandboxSimulateOrderRequest {
	return CreateSandboxSimulateOrderRequestFromJSONTyped(json, false);
}
export function CreateSandboxSimulateOrderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateOrderRequest {
	if (json == null) return json;
	return {
		'lines': ((json['lines'] as Array<any>).map(CreateSandboxSimulateOrderRequestLinesFromJSON)),
		'platform': json['platform'] ?? undefined,
		'address': json['address'] ?? undefined,
		'buyer': !exists(json, 'buyer') ? undefined : CreateSandboxSimulateOrderRequestBuyerFromJSON(json['buyer']),
		'shippingCharged': json['shippingCharged'] ?? undefined,
	};
}
export function CreateSandboxSimulateOrderRequestToJSON(value?: CreateSandboxSimulateOrderRequest | null): any {
	if (value == null) return value;
	return {
		'lines': ((value.lines as Array<any>).map(CreateSandboxSimulateOrderRequestLinesToJSON)),
		'platform': value.platform,
		'address': value.address,
		'buyer': CreateSandboxSimulateOrderRequestBuyerToJSON(value.buyer),
		'shippingCharged': value.shippingCharged,
	};
}
