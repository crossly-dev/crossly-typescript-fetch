import { exists } from '../../runtime.ts';
import { CreateOrderRefundRequest, CreateOrderRefundRequestFromJSON, CreateOrderRefundRequestToJSON } from '../order/CreateOrderRefundRequest.ts';
export interface CreateReturnAcceptRequest {
	refund?: CreateOrderRefundRequest;
}
export function CreateReturnAcceptRequestFromJSON(json: any): CreateReturnAcceptRequest {
	return CreateReturnAcceptRequestFromJSONTyped(json, false);
}
export function CreateReturnAcceptRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateReturnAcceptRequest {
	if (json == null) return json;
	return {
		'refund': !exists(json, 'refund') ? undefined : CreateOrderRefundRequestFromJSON(json['refund']),
	};
}
export function CreateReturnAcceptRequestToJSON(value?: CreateReturnAcceptRequest | null): any {
	if (value == null) return value;
	return {
		'refund': CreateOrderRefundRequestToJSON(value.refund),
	};
}
