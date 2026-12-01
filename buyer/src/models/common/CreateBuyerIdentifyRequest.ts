import { exists } from '../../runtime.ts';
import { NsValue, NsValueFromJSON, NsValueToJSON } from './NsValue.ts';
export interface CreateBuyerIdentifyRequest {
	identifier?: NsValue;
	/** The locked-on frame. JPEG, already cropped to the reticle by the client. */
	imageBase64?: string;
	/** A price the buyer can see on a shelf label, so "cheaper" means cheaper. */
	pagePriceCents?: any | null;
	currency?: string;
	/** The Live Shop trip this belongs to. */
	sessionId?: string;
	/**
	 * Opt out of the one rung that costs money. For a client on a metered
	 * connection, or a buyer who would rather have a fast miss than a slow hit.
	 */
	allowVision?: boolean;
}
export function CreateBuyerIdentifyRequestFromJSON(json: any): CreateBuyerIdentifyRequest {
	return CreateBuyerIdentifyRequestFromJSONTyped(json, false);
}
export function CreateBuyerIdentifyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerIdentifyRequest {
	if (json == null) return json;
	return {
		'identifier': !exists(json, 'identifier') ? undefined : NsValueFromJSON(json['identifier']),
		'imageBase64': json['imageBase64'] ?? undefined,
		'pagePriceCents': json['pagePriceCents'] ?? undefined,
		'currency': json['currency'] ?? undefined,
		'sessionId': json['sessionId'] ?? undefined,
		'allowVision': json['allowVision'] ?? undefined,
	};
}
export function CreateBuyerIdentifyRequestToJSON(value?: CreateBuyerIdentifyRequest | null): any {
	if (value == null) return value;
	return {
		'identifier': NsValueToJSON(value.identifier),
		'imageBase64': value.imageBase64,
		'pagePriceCents': value.pagePriceCents,
		'currency': value.currency,
		'sessionId': value.sessionId,
		'allowVision': value.allowVision,
	};
}
