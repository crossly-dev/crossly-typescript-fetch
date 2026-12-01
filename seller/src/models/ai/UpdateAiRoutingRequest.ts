import { exists } from '../../runtime.ts';
import { UpdateAiRoutingRequestChain, UpdateAiRoutingRequestChainFromJSON, UpdateAiRoutingRequestChainToJSON } from './UpdateAiRoutingRequestChain.ts';
export interface UpdateAiRoutingRequest {
	/** The scope's own chain, first = primary; [] = only the "All" keys serve it. */
	chain?: Array<UpdateAiRoutingRequestChain>;
	enabled?: boolean | null;
	model?: string | null;
}
export function UpdateAiRoutingRequestFromJSON(json: any): UpdateAiRoutingRequest {
	return UpdateAiRoutingRequestFromJSONTyped(json, false);
}
export function UpdateAiRoutingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAiRoutingRequest {
	if (json == null) return json;
	return {
		'chain': !exists(json, 'chain') ? undefined : ((json['chain'] as Array<any>).map(UpdateAiRoutingRequestChainFromJSON)),
		'enabled': json['enabled'] ?? undefined,
		'model': json['model'] ?? undefined,
	};
}
export function UpdateAiRoutingRequestToJSON(value?: UpdateAiRoutingRequest | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain === undefined ? undefined : ((value.chain as Array<any>).map(UpdateAiRoutingRequestChainToJSON)),
		'enabled': value.enabled,
		'model': value.model,
	};
}
