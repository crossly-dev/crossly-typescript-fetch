import { CreateWeb3PhygitalRedeemRequestShipTo, CreateWeb3PhygitalRedeemRequestShipToFromJSON, CreateWeb3PhygitalRedeemRequestShipToToJSON } from './CreateWeb3PhygitalRedeemRequestShipTo.ts';
export interface CreateWeb3PhygitalRedeemRequest {
	shipTo: CreateWeb3PhygitalRedeemRequestShipTo;
}
export function CreateWeb3PhygitalRedeemRequestFromJSON(json: any): CreateWeb3PhygitalRedeemRequest {
	return CreateWeb3PhygitalRedeemRequestFromJSONTyped(json, false);
}
export function CreateWeb3PhygitalRedeemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3PhygitalRedeemRequest {
	if (json == null) return json;
	return {
		'shipTo': CreateWeb3PhygitalRedeemRequestShipToFromJSON(json['shipTo']),
	};
}
export function CreateWeb3PhygitalRedeemRequestToJSON(value?: CreateWeb3PhygitalRedeemRequest | null): any {
	if (value == null) return value;
	return {
		'shipTo': CreateWeb3PhygitalRedeemRequestShipToToJSON(value.shipTo),
	};
}
