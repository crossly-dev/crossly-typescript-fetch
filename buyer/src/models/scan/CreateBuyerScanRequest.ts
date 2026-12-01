import { exists } from '../../runtime.ts';
import { NsValue, NsValueFromJSON, NsValueToJSON } from '../common/NsValue.ts';
export interface CreateBuyerScanRequest {
	identifier?: NsValue;
	/** A photo. Establishes resemblance only — see the file header. */
	imageBase64?: string;
	mimeType?: string;
	/** What the buyer is looking at, so "cheaper" means cheaper than that. */
	pagePriceCents?: any | null;
	currency?: string;
	/** Live Shop trip this scan belongs to. Omit for a one-off lookup. */
	sessionId?: string;
}
export function CreateBuyerScanRequestFromJSON(json: any): CreateBuyerScanRequest {
	return CreateBuyerScanRequestFromJSONTyped(json, false);
}
export function CreateBuyerScanRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerScanRequest {
	if (json == null) return json;
	return {
		'identifier': !exists(json, 'identifier') ? undefined : NsValueFromJSON(json['identifier']),
		'imageBase64': json['imageBase64'] ?? undefined,
		'mimeType': json['mimeType'] ?? undefined,
		'pagePriceCents': json['pagePriceCents'] ?? undefined,
		'currency': json['currency'] ?? undefined,
		'sessionId': json['sessionId'] ?? undefined,
	};
}
export function CreateBuyerScanRequestToJSON(value?: CreateBuyerScanRequest | null): any {
	if (value == null) return value;
	return {
		'identifier': NsValueToJSON(value.identifier),
		'imageBase64': value.imageBase64,
		'mimeType': value.mimeType,
		'pagePriceCents': value.pagePriceCents,
		'currency': value.currency,
		'sessionId': value.sessionId,
	};
}
