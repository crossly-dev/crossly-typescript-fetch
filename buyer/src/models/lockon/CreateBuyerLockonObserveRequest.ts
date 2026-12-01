import { exists } from '../../runtime.ts';
import { CreateBuyerLockonObserveRequestAttributes, CreateBuyerLockonObserveRequestAttributesFromJSON, CreateBuyerLockonObserveRequestAttributesToJSON } from './CreateBuyerLockonObserveRequestAttributes.ts';
import { NsValue, NsValueFromJSON, NsValueToJSON } from '../common/NsValue.ts';
export interface CreateBuyerLockonObserveRequest {
	barcode?: NsValue;
	/** Raw text the device OCR'd this frame. A style code in here is identity. */
	ocrText?: string;
	attributes?: CreateBuyerLockonObserveRequestAttributes;
	/** A frame, sent only when the cheap evidence has not settled it. */
	imageBase64?: string;
	pagePriceCents?: any | null;
	currency?: string;
}
export function CreateBuyerLockonObserveRequestFromJSON(json: any): CreateBuyerLockonObserveRequest {
	return CreateBuyerLockonObserveRequestFromJSONTyped(json, false);
}
export function CreateBuyerLockonObserveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLockonObserveRequest {
	if (json == null) return json;
	return {
		'barcode': !exists(json, 'barcode') ? undefined : NsValueFromJSON(json['barcode']),
		'ocrText': json['ocrText'] ?? undefined,
		'attributes': !exists(json, 'attributes') ? undefined : CreateBuyerLockonObserveRequestAttributesFromJSON(json['attributes']),
		'imageBase64': json['imageBase64'] ?? undefined,
		'pagePriceCents': json['pagePriceCents'] ?? undefined,
		'currency': json['currency'] ?? undefined,
	};
}
export function CreateBuyerLockonObserveRequestToJSON(value?: CreateBuyerLockonObserveRequest | null): any {
	if (value == null) return value;
	return {
		'barcode': NsValueToJSON(value.barcode),
		'ocrText': value.ocrText,
		'attributes': CreateBuyerLockonObserveRequestAttributesToJSON(value.attributes),
		'imageBase64': value.imageBase64,
		'pagePriceCents': value.pagePriceCents,
		'currency': value.currency,
	};
}
