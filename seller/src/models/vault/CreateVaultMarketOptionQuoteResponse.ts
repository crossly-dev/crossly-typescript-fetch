import { exists } from '../../runtime.ts';
import { CreateVaultMarketOptionQuoteResponseOneOf1Greeks, CreateVaultMarketOptionQuoteResponseOneOf1GreeksFromJSON, CreateVaultMarketOptionQuoteResponseOneOf1GreeksToJSON } from './CreateVaultMarketOptionQuoteResponseOneOf1Greeks.ts';
import { CreateVaultMarketOptionQuoteResponseOneOf1Payoff, CreateVaultMarketOptionQuoteResponseOneOf1PayoffFromJSON, CreateVaultMarketOptionQuoteResponseOneOf1PayoffToJSON } from './CreateVaultMarketOptionQuoteResponseOneOf1Payoff.ts';
import { CreateVaultMarketOptionQuoteResponseOneOfContract, CreateVaultMarketOptionQuoteResponseOneOfContractFromJSON, CreateVaultMarketOptionQuoteResponseOneOfContractToJSON } from './CreateVaultMarketOptionQuoteResponseOneOfContract.ts';
export interface CreateVaultMarketOptionQuoteResponse {
	ok: boolean;
	problem?: string | null;
	message?: string | null;
	contract: CreateVaultMarketOptionQuoteResponseOneOfContract;
	spotCents?: number | null;
	rate: number;
	years: number;
	refVol: number;
	side?: CreateVaultMarketOptionQuoteResponseSideEnum;
	qtyMilli?: number;
	priceCents?: number | null;
	iv?: number | null;
	theoCents?: number;
	premiumCents?: number | null;
	feeCents?: number;
	greeks?: CreateVaultMarketOptionQuoteResponseOneOf1Greeks;
	payoff?: CreateVaultMarketOptionQuoteResponseOneOf1Payoff | null;
	venue?: CreateVaultMarketOptionQuoteResponseVenueEnum;
	ivLabel?: string;
}
export enum CreateVaultMarketOptionQuoteResponseSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}/**
*/
export enum CreateVaultMarketOptionQuoteResponseVenueEnum {
	Self = 'self',
	Partner = 'partner',
	Paper = 'paper'
}
export function CreateVaultMarketOptionQuoteResponseFromJSON(json: any): CreateVaultMarketOptionQuoteResponse {
	return CreateVaultMarketOptionQuoteResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketOptionQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionQuoteResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'problem': json['problem'] ?? undefined,
		'message': json['message'] ?? undefined,
		'contract': CreateVaultMarketOptionQuoteResponseOneOfContractFromJSON(json['contract']),
		'spotCents': json['spotCents'] ?? undefined,
		'rate': json['rate'],
		'years': json['years'],
		'refVol': json['refVol'],
		'side': json['side'] ?? undefined,
		'qtyMilli': json['qtyMilli'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'iv': json['iv'] ?? undefined,
		'theoCents': json['theoCents'] ?? undefined,
		'premiumCents': json['premiumCents'] ?? undefined,
		'feeCents': json['feeCents'] ?? undefined,
		'greeks': !exists(json, 'greeks') ? undefined : CreateVaultMarketOptionQuoteResponseOneOf1GreeksFromJSON(json['greeks']),
		'payoff': !exists(json, 'payoff') ? undefined : CreateVaultMarketOptionQuoteResponseOneOf1PayoffFromJSON(json['payoff']),
		'venue': json['venue'] ?? undefined,
		'ivLabel': json['ivLabel'] ?? undefined,
	};
}
export function CreateVaultMarketOptionQuoteResponseToJSON(value?: CreateVaultMarketOptionQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'problem': value.problem,
		'message': value.message,
		'contract': CreateVaultMarketOptionQuoteResponseOneOfContractToJSON(value.contract),
		'spotCents': value.spotCents,
		'rate': value.rate,
		'years': value.years,
		'refVol': value.refVol,
		'side': value.side,
		'qtyMilli': value.qtyMilli,
		'priceCents': value.priceCents,
		'iv': value.iv,
		'theoCents': value.theoCents,
		'premiumCents': value.premiumCents,
		'feeCents': value.feeCents,
		'greeks': CreateVaultMarketOptionQuoteResponseOneOf1GreeksToJSON(value.greeks),
		'payoff': CreateVaultMarketOptionQuoteResponseOneOf1PayoffToJSON(value.payoff),
		'venue': value.venue,
		'ivLabel': value.ivLabel,
	};
}
