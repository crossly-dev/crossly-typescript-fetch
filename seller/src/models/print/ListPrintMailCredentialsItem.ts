import { exists } from '../../runtime.ts';
import { ListPrintMailCredentialsItemReturnAddress, ListPrintMailCredentialsItemReturnAddressFromJSON, ListPrintMailCredentialsItemReturnAddressToJSON } from './ListPrintMailCredentialsItemReturnAddress.ts';
export interface ListPrintMailCredentialsItem {
	id: string;
	provider: string;
	providerLabel: string;
	mode: string;
	label: string;
	keyLast4: string;
	returnAddress?: ListPrintMailCredentialsItemReturnAddress | null;
	piecePriceCents: { [key: string]: any; };
	storefrontId?: string | null;
	lastTestedAt?: Date | null;
	lastTestOk?: boolean | null;
	createdAt: Date;
}
export function ListPrintMailCredentialsItemFromJSON(json: any): ListPrintMailCredentialsItem {
	return ListPrintMailCredentialsItemFromJSONTyped(json, false);
}
export function ListPrintMailCredentialsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPrintMailCredentialsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'provider': json['provider'],
		'providerLabel': json['providerLabel'],
		'mode': json['mode'],
		'label': json['label'],
		'keyLast4': json['keyLast4'],
		'returnAddress': !exists(json, 'returnAddress') ? undefined : ListPrintMailCredentialsItemReturnAddressFromJSON(json['returnAddress']),
		'piecePriceCents': json['piecePriceCents'],
		'storefrontId': json['storefrontId'] ?? undefined,
		'lastTestedAt': !exists(json, 'lastTestedAt') ? undefined : (json['lastTestedAt'] === null ? null : new Date(json['lastTestedAt'])),
		'lastTestOk': json['lastTestOk'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function ListPrintMailCredentialsItemToJSON(value?: ListPrintMailCredentialsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'provider': value.provider,
		'providerLabel': value.providerLabel,
		'mode': value.mode,
		'label': value.label,
		'keyLast4': value.keyLast4,
		'returnAddress': ListPrintMailCredentialsItemReturnAddressToJSON(value.returnAddress),
		'piecePriceCents': value.piecePriceCents,
		'storefrontId': value.storefrontId,
		'lastTestedAt': value.lastTestedAt === undefined ? undefined : (value.lastTestedAt === null ? null : value.lastTestedAt.toISOString()),
		'lastTestOk': value.lastTestOk,
		'createdAt': (value.createdAt.toISOString()),
	};
}
