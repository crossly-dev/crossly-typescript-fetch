import { CreateVaultMarketOptionComboRequestLegs, CreateVaultMarketOptionComboRequestLegsFromJSON, CreateVaultMarketOptionComboRequestLegsToJSON } from './CreateVaultMarketOptionComboRequestLegs.ts';
export interface CreateVaultMarketOptionComboRequest {
	legs: Array<CreateVaultMarketOptionComboRequestLegs>;
	quantity: number;
	limitNetCents: number;
	strategy?: CreateVaultMarketOptionComboRequestStrategyEnum;
	tif?: CreateVaultMarketOptionComboRequestTifEnum;
	expiresAt?: string | null;
	postOnly?: boolean;
	clientOrderId?: string | null;
	subaccountId?: string | null;
}
export enum CreateVaultMarketOptionComboRequestStrategyEnum {
	Custom = 'custom',
	Vertical = 'vertical',
	Calendar = 'calendar',
	Diagonal = 'diagonal',
	Straddle = 'straddle',
	Strangle = 'strangle',
	Butterfly = 'butterfly',
	IronCondor = 'iron_condor',
	Collar = 'collar',
	Roll = 'roll'
}/**
*/
export enum CreateVaultMarketOptionComboRequestTifEnum {
	Gtc = 'gtc',
	Gtd = 'gtd',
	Ioc = 'ioc'
}
export function CreateVaultMarketOptionComboRequestFromJSON(json: any): CreateVaultMarketOptionComboRequest {
	return CreateVaultMarketOptionComboRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketOptionComboRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionComboRequest {
	if (json == null) return json;
	return {
		'legs': ((json['legs'] as Array<any>).map(CreateVaultMarketOptionComboRequestLegsFromJSON)),
		'quantity': json['quantity'],
		'limitNetCents': json['limitNetCents'],
		'strategy': json['strategy'] ?? undefined,
		'tif': json['tif'] ?? undefined,
		'expiresAt': json['expiresAt'] ?? undefined,
		'postOnly': json['postOnly'] ?? undefined,
		'clientOrderId': json['clientOrderId'] ?? undefined,
		'subaccountId': json['subaccountId'] ?? undefined,
	};
}
export function CreateVaultMarketOptionComboRequestToJSON(value?: CreateVaultMarketOptionComboRequest | null): any {
	if (value == null) return value;
	return {
		'legs': ((value.legs as Array<any>).map(CreateVaultMarketOptionComboRequestLegsToJSON)),
		'quantity': value.quantity,
		'limitNetCents': value.limitNetCents,
		'strategy': value.strategy,
		'tif': value.tif,
		'expiresAt': value.expiresAt,
		'postOnly': value.postOnly,
		'clientOrderId': value.clientOrderId,
		'subaccountId': value.subaccountId,
	};
}
