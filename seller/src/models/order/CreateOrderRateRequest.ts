import { exists } from '../../runtime.ts';
import { CreateOrderRateRequestCustoms, CreateOrderRateRequestCustomsFromJSON, CreateOrderRateRequestCustomsToJSON } from './CreateOrderRateRequestCustoms.ts';
import { CreateOrderRateRequestInsurance, CreateOrderRateRequestInsuranceFromJSON, CreateOrderRateRequestInsuranceToJSON } from './CreateOrderRateRequestInsurance.ts';
export interface CreateOrderRateRequest {
	weightOz: number;
	insurance?: CreateOrderRateRequestInsurance | null;
	signature?: CreateOrderRateRequestSignatureEnum;
	customs?: CreateOrderRateRequestCustoms;
	presetId?: string;
	lengthIn?: number;
	widthIn?: number;
	heightIn?: number;
}
export enum CreateOrderRateRequestSignatureEnum {
	None = 'none',
	Standard = 'standard',
	Adult = 'adult'
}
export function CreateOrderRateRequestFromJSON(json: any): CreateOrderRateRequest {
	return CreateOrderRateRequestFromJSONTyped(json, false);
}
export function CreateOrderRateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderRateRequest {
	if (json == null) return json;
	return {
		'weightOz': json['weightOz'],
		'insurance': !exists(json, 'insurance') ? undefined : CreateOrderRateRequestInsuranceFromJSON(json['insurance']),
		'signature': json['signature'] ?? undefined,
		'customs': !exists(json, 'customs') ? undefined : CreateOrderRateRequestCustomsFromJSON(json['customs']),
		'presetId': json['presetId'] ?? undefined,
		'lengthIn': json['lengthIn'] ?? undefined,
		'widthIn': json['widthIn'] ?? undefined,
		'heightIn': json['heightIn'] ?? undefined,
	};
}
export function CreateOrderRateRequestToJSON(value?: CreateOrderRateRequest | null): any {
	if (value == null) return value;
	return {
		'weightOz': value.weightOz,
		'insurance': CreateOrderRateRequestInsuranceToJSON(value.insurance),
		'signature': value.signature,
		'customs': CreateOrderRateRequestCustomsToJSON(value.customs),
		'presetId': value.presetId,
		'lengthIn': value.lengthIn,
		'widthIn': value.widthIn,
		'heightIn': value.heightIn,
	};
}
