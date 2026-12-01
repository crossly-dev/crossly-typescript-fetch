import { exists } from '../../runtime.ts';
import { CreateLoyaltyAirdropPrepareResponseDataOneOfTxs, CreateLoyaltyAirdropPrepareResponseDataOneOfTxsFromJSON, CreateLoyaltyAirdropPrepareResponseDataOneOfTxsToJSON } from './CreateLoyaltyAirdropPrepareResponseDataOneOfTxs.ts';
export interface CreateLoyaltyAirdropPrepareResponseData {
	chain: string;
	from: string;
	txs?: Array<CreateLoyaltyAirdropPrepareResponseDataOneOfTxs>;
	lastValidBlockHeight?: number;
	id: string;
	recipient: string;
	quantity: number;
	to?: string | null;
	data?: string;
}
export function CreateLoyaltyAirdropPrepareResponseDataFromJSON(json: any): CreateLoyaltyAirdropPrepareResponseData {
	return CreateLoyaltyAirdropPrepareResponseDataFromJSONTyped(json, false);
}
export function CreateLoyaltyAirdropPrepareResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyAirdropPrepareResponseData {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'from': json['from'],
		'txs': !exists(json, 'txs') ? undefined : ((json['txs'] as Array<any>).map(CreateLoyaltyAirdropPrepareResponseDataOneOfTxsFromJSON)),
		'lastValidBlockHeight': json['lastValidBlockHeight'] ?? undefined,
		'id': json['id'],
		'recipient': json['recipient'],
		'quantity': json['quantity'],
		'to': json['to'] ?? undefined,
		'data': json['data'] ?? undefined,
	};
}
export function CreateLoyaltyAirdropPrepareResponseDataToJSON(value?: CreateLoyaltyAirdropPrepareResponseData | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'from': value.from,
		'txs': value.txs === undefined ? undefined : ((value.txs as Array<any>).map(CreateLoyaltyAirdropPrepareResponseDataOneOfTxsToJSON)),
		'lastValidBlockHeight': value.lastValidBlockHeight,
		'id': value.id,
		'recipient': value.recipient,
		'quantity': value.quantity,
		'to': value.to,
		'data': value.data,
	};
}
