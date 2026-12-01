import { exists } from '../../runtime.ts';
import { CreateVaultMarketPredictionCardResponseAmounts, CreateVaultMarketPredictionCardResponseAmountsFromJSON, CreateVaultMarketPredictionCardResponseAmountsToJSON } from './CreateVaultMarketPredictionCardResponseAmounts.ts';
export interface CreateVaultMarketPredictionCardResponse {
	id: string;
	title: string;
	ticker: string;
	side: string;
	outcome?: string | null;
	expiryDay: string;
	practice: boolean;
	headline: string;
	handle?: string | null;
	showAmounts: boolean;
	amounts?: CreateVaultMarketPredictionCardResponseAmounts | null;
	revoked: boolean;
	createdAt: string;
	url: string;
}
export function CreateVaultMarketPredictionCardResponseFromJSON(json: any): CreateVaultMarketPredictionCardResponse {
	return CreateVaultMarketPredictionCardResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketPredictionCardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionCardResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'ticker': json['ticker'],
		'side': json['side'],
		'outcome': json['outcome'] ?? undefined,
		'expiryDay': json['expiryDay'],
		'practice': json['practice'],
		'headline': json['headline'],
		'handle': json['handle'] ?? undefined,
		'showAmounts': json['showAmounts'],
		'amounts': !exists(json, 'amounts') ? undefined : CreateVaultMarketPredictionCardResponseAmountsFromJSON(json['amounts']),
		'revoked': json['revoked'],
		'createdAt': json['createdAt'],
		'url': json['url'],
	};
}
export function CreateVaultMarketPredictionCardResponseToJSON(value?: CreateVaultMarketPredictionCardResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'ticker': value.ticker,
		'side': value.side,
		'outcome': value.outcome,
		'expiryDay': value.expiryDay,
		'practice': value.practice,
		'headline': value.headline,
		'handle': value.handle,
		'showAmounts': value.showAmounts,
		'amounts': CreateVaultMarketPredictionCardResponseAmountsToJSON(value.amounts),
		'revoked': value.revoked,
		'createdAt': value.createdAt,
		'url': value.url,
	};
}
