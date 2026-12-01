import { exists } from '../../runtime.ts';
import { CreateVaultMarketOptionQuoteResponseOneOfContract, CreateVaultMarketOptionQuoteResponseOneOfContractFromJSON, CreateVaultMarketOptionQuoteResponseOneOfContractToJSON } from './CreateVaultMarketOptionQuoteResponseOneOfContract.ts';
import { GetVaultMarketOptionPositionResponsePositionsGreeks, GetVaultMarketOptionPositionResponsePositionsGreeksFromJSON, GetVaultMarketOptionPositionResponsePositionsGreeksToJSON } from './GetVaultMarketOptionPositionResponsePositionsGreeks.ts';
export interface GetVaultMarketOptionPositionResponsePositions {
	id: string;
	venue: GetVaultMarketOptionPositionResponsePositionsVenueEnum;
	status: string;
	contract: CreateVaultMarketOptionQuoteResponseOneOfContract;
	qtyMilli: number;
	avgPriceCents: number;
	markCents?: number | null;
	unrealizedCents?: number | null;
	realizedCents: number;
	settledCents?: number | null;
	settledToCents?: number | null;
	hedgeFlag?: string | null;
	greeks?: GetVaultMarketOptionPositionResponsePositionsGreeks | null;
	adlLights: number;
	openedAt: string;
}
export enum GetVaultMarketOptionPositionResponsePositionsVenueEnum {
	Self = 'self',
	Partner = 'partner'
}
export function GetVaultMarketOptionPositionResponsePositionsFromJSON(json: any): GetVaultMarketOptionPositionResponsePositions {
	return GetVaultMarketOptionPositionResponsePositionsFromJSONTyped(json, false);
}
export function GetVaultMarketOptionPositionResponsePositionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionPositionResponsePositions {
	if (json == null) return json;
	return {
		'id': json['id'],
		'venue': json['venue'],
		'status': json['status'],
		'contract': CreateVaultMarketOptionQuoteResponseOneOfContractFromJSON(json['contract']),
		'qtyMilli': json['qtyMilli'],
		'avgPriceCents': json['avgPriceCents'],
		'markCents': json['markCents'] ?? undefined,
		'unrealizedCents': json['unrealizedCents'] ?? undefined,
		'realizedCents': json['realizedCents'],
		'settledCents': json['settledCents'] ?? undefined,
		'settledToCents': json['settledToCents'] ?? undefined,
		'hedgeFlag': json['hedgeFlag'] ?? undefined,
		'greeks': !exists(json, 'greeks') ? undefined : GetVaultMarketOptionPositionResponsePositionsGreeksFromJSON(json['greeks']),
		'adlLights': json['adlLights'],
		'openedAt': json['openedAt'],
	};
}
export function GetVaultMarketOptionPositionResponsePositionsToJSON(value?: GetVaultMarketOptionPositionResponsePositions | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'venue': value.venue,
		'status': value.status,
		'contract': CreateVaultMarketOptionQuoteResponseOneOfContractToJSON(value.contract),
		'qtyMilli': value.qtyMilli,
		'avgPriceCents': value.avgPriceCents,
		'markCents': value.markCents,
		'unrealizedCents': value.unrealizedCents,
		'realizedCents': value.realizedCents,
		'settledCents': value.settledCents,
		'settledToCents': value.settledToCents,
		'hedgeFlag': value.hedgeFlag,
		'greeks': GetVaultMarketOptionPositionResponsePositionsGreeksToJSON(value.greeks),
		'adlLights': value.adlLights,
		'openedAt': value.openedAt,
	};
}
