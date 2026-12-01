import { exists } from '../../runtime.ts';
import { GetBuyerScanSessionResponseCapturesIdentifier, GetBuyerScanSessionResponseCapturesIdentifierFromJSON, GetBuyerScanSessionResponseCapturesIdentifierToJSON } from './GetBuyerScanSessionResponseCapturesIdentifier.ts';
export interface GetBuyerScanSessionResponseCaptures {
	id: string;
	matchMethod: string;
	identifier?: GetBuyerScanSessionResponseCapturesIdentifier | null;
	verdict: string;
	displayLine?: string | null;
	savingCents?: number | null;
	createdAt: string;
}
export function GetBuyerScanSessionResponseCapturesFromJSON(json: any): GetBuyerScanSessionResponseCaptures {
	return GetBuyerScanSessionResponseCapturesFromJSONTyped(json, false);
}
export function GetBuyerScanSessionResponseCapturesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerScanSessionResponseCaptures {
	if (json == null) return json;
	return {
		'id': json['id'],
		'matchMethod': json['matchMethod'],
		'identifier': !exists(json, 'identifier') ? undefined : GetBuyerScanSessionResponseCapturesIdentifierFromJSON(json['identifier']),
		'verdict': json['verdict'],
		'displayLine': json['displayLine'] ?? undefined,
		'savingCents': json['savingCents'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function GetBuyerScanSessionResponseCapturesToJSON(value?: GetBuyerScanSessionResponseCaptures | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'matchMethod': value.matchMethod,
		'identifier': GetBuyerScanSessionResponseCapturesIdentifierToJSON(value.identifier),
		'verdict': value.verdict,
		'displayLine': value.displayLine,
		'savingCents': value.savingCents,
		'createdAt': value.createdAt,
	};
}
