import { GetVaultReceiptResponseChain, GetVaultReceiptResponseChainFromJSON, GetVaultReceiptResponseChainToJSON } from './GetVaultReceiptResponseChain.ts';
import { GetVaultReceiptResponseEvents, GetVaultReceiptResponseEventsFromJSON, GetVaultReceiptResponseEventsToJSON } from './GetVaultReceiptResponseEvents.ts';
export interface GetVaultReceiptResponse {
	receiptNo: string;
	issuer: string;
	form: GetVaultReceiptResponseFormEnum;
	termsVersion: string;
	status: GetVaultReceiptResponseStatusEnum;
	certNo?: string | null;
	bookKey: string;
	title?: string | null;
	imageUrl?: string | null;
	head: string;
	chain: GetVaultReceiptResponseChain;
	events: Array<GetVaultReceiptResponseEvents>;
}
export enum GetVaultReceiptResponseFormEnum {
	NonNegotiable = 'non_negotiable',
	Negotiable = 'negotiable'
}/**
*/
export enum GetVaultReceiptResponseStatusEnum {
	Void = 'void',
	Pledged = 'pledged',
	Issued = 'issued',
	Transferred = 'transferred',
	Surrendered = 'surrendered'
}
export function GetVaultReceiptResponseFromJSON(json: any): GetVaultReceiptResponse {
	return GetVaultReceiptResponseFromJSONTyped(json, false);
}
export function GetVaultReceiptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultReceiptResponse {
	if (json == null) return json;
	return {
		'receiptNo': json['receiptNo'],
		'issuer': json['issuer'],
		'form': json['form'],
		'termsVersion': json['termsVersion'],
		'status': json['status'],
		'certNo': json['certNo'] ?? undefined,
		'bookKey': json['bookKey'],
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'head': json['head'],
		'chain': GetVaultReceiptResponseChainFromJSON(json['chain']),
		'events': ((json['events'] as Array<any>).map(GetVaultReceiptResponseEventsFromJSON)),
	};
}
export function GetVaultReceiptResponseToJSON(value?: GetVaultReceiptResponse | null): any {
	if (value == null) return value;
	return {
		'receiptNo': value.receiptNo,
		'issuer': value.issuer,
		'form': value.form,
		'termsVersion': value.termsVersion,
		'status': value.status,
		'certNo': value.certNo,
		'bookKey': value.bookKey,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'head': value.head,
		'chain': GetVaultReceiptResponseChainToJSON(value.chain),
		'events': ((value.events as Array<any>).map(GetVaultReceiptResponseEventsToJSON)),
	};
}
