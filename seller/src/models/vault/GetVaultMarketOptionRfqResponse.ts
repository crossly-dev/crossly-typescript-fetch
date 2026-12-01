import { GetVaultMarketOptionComboRfqResponseAnswers, GetVaultMarketOptionComboRfqResponseAnswersFromJSON, GetVaultMarketOptionComboRfqResponseAnswersToJSON } from './GetVaultMarketOptionComboRfqResponseAnswers.ts';
export interface GetVaultMarketOptionRfqResponse {
	id: string;
	contractId: string;
	side: GetVaultMarketOptionRfqResponseSideEnum;
	qtyMilli: number;
	status: GetVaultMarketOptionRfqResponseStatusEnum;
	filledMilli: number;
	expiresAt: string;
	mine: boolean;
	limitCents?: number | null;
	answers: Array<GetVaultMarketOptionComboRfqResponseAnswers>;
}
export enum GetVaultMarketOptionRfqResponseSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}/**
*/
export enum GetVaultMarketOptionRfqResponseStatusEnum {
	Expired = 'expired',
	Cancelled = 'cancelled',
	Open = 'open',
	Filled = 'filled'
}
export function GetVaultMarketOptionRfqResponseFromJSON(json: any): GetVaultMarketOptionRfqResponse {
	return GetVaultMarketOptionRfqResponseFromJSONTyped(json, false);
}
export function GetVaultMarketOptionRfqResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionRfqResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'contractId': json['contractId'],
		'side': json['side'],
		'qtyMilli': json['qtyMilli'],
		'status': json['status'],
		'filledMilli': json['filledMilli'],
		'expiresAt': json['expiresAt'],
		'mine': json['mine'],
		'limitCents': json['limitCents'] ?? undefined,
		'answers': ((json['answers'] as Array<any>).map(GetVaultMarketOptionComboRfqResponseAnswersFromJSON)),
	};
}
export function GetVaultMarketOptionRfqResponseToJSON(value?: GetVaultMarketOptionRfqResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'contractId': value.contractId,
		'side': value.side,
		'qtyMilli': value.qtyMilli,
		'status': value.status,
		'filledMilli': value.filledMilli,
		'expiresAt': value.expiresAt,
		'mine': value.mine,
		'limitCents': value.limitCents,
		'answers': ((value.answers as Array<any>).map(GetVaultMarketOptionComboRfqResponseAnswersToJSON)),
	};
}
