import { exists } from '../../runtime.ts';
import { CreateGeoLocationCheckRequestAddress, CreateGeoLocationCheckRequestAddressFromJSON, CreateGeoLocationCheckRequestAddressToJSON } from './CreateGeoLocationCheckRequestAddress.ts';
export interface CreateGeoLocationCheckRequest {
	address: CreateGeoLocationCheckRequestAddress;
	presetId?: string;
	policy?: { [key: string]: any; };
	consolidateVia?: CreateGeoLocationCheckRequestAddress;
}
export function CreateGeoLocationCheckRequestFromJSON(json: any): CreateGeoLocationCheckRequest {
	return CreateGeoLocationCheckRequestFromJSONTyped(json, false);
}
export function CreateGeoLocationCheckRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGeoLocationCheckRequest {
	if (json == null) return json;
	return {
		'address': CreateGeoLocationCheckRequestAddressFromJSON(json['address']),
		'presetId': json['presetId'] ?? undefined,
		'policy': json['policy'] ?? undefined,
		'consolidateVia': !exists(json, 'consolidateVia') ? undefined : CreateGeoLocationCheckRequestAddressFromJSON(json['consolidateVia']),
	};
}
export function CreateGeoLocationCheckRequestToJSON(value?: CreateGeoLocationCheckRequest | null): any {
	if (value == null) return value;
	return {
		'address': CreateGeoLocationCheckRequestAddressToJSON(value.address),
		'presetId': value.presetId,
		'policy': value.policy,
		'consolidateVia': CreateGeoLocationCheckRequestAddressToJSON(value.consolidateVia),
	};
}
