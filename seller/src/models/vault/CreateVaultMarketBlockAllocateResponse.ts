import { ListVaultMarketBlocksItem, ListVaultMarketBlocksItemFromJSON, ListVaultMarketBlocksItemToJSON } from './ListVaultMarketBlocksItem.ts';
export interface CreateVaultMarketBlockAllocateResponse {
	outcome: CreateVaultMarketBlockAllocateResponseOutcomeEnum;
	block: ListVaultMarketBlocksItem;
}
export enum CreateVaultMarketBlockAllocateResponseOutcomeEnum {
	None = 'none',
	Waiting = 'waiting',
	Allocated = 'allocated',
	NothingFilled = 'nothing_filled'
}
export function CreateVaultMarketBlockAllocateResponseFromJSON(json: any): CreateVaultMarketBlockAllocateResponse {
	return CreateVaultMarketBlockAllocateResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketBlockAllocateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketBlockAllocateResponse {
	if (json == null) return json;
	return {
		'outcome': json['outcome'],
		'block': ListVaultMarketBlocksItemFromJSON(json['block']),
	};
}
export function CreateVaultMarketBlockAllocateResponseToJSON(value?: CreateVaultMarketBlockAllocateResponse | null): any {
	if (value == null) return value;
	return {
		'outcome': value.outcome,
		'block': ListVaultMarketBlocksItemToJSON(value.block),
	};
}
