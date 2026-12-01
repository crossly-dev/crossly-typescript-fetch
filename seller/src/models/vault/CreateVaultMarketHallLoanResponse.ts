import { CreateVaultMarketHallLoanResponseNext, CreateVaultMarketHallLoanResponseNextFromJSON, CreateVaultMarketHallLoanResponseNextToJSON } from './CreateVaultMarketHallLoanResponseNext.ts';
export interface CreateVaultMarketHallLoanResponse {
	status: string;
	resumed: boolean;
	next: CreateVaultMarketHallLoanResponseNext;
}
export function CreateVaultMarketHallLoanResponseFromJSON(json: any): CreateVaultMarketHallLoanResponse {
	return CreateVaultMarketHallLoanResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketHallLoanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketHallLoanResponse {
	if (json == null) return json;
	return {
		'status': json['status'],
		'resumed': json['resumed'],
		'next': CreateVaultMarketHallLoanResponseNextFromJSON(json['next']),
	};
}
export function CreateVaultMarketHallLoanResponseToJSON(value?: CreateVaultMarketHallLoanResponse | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'resumed': value.resumed,
		'next': CreateVaultMarketHallLoanResponseNextToJSON(value.next),
	};
}
