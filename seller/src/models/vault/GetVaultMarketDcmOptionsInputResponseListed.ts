import { exists } from '../../runtime.ts';
import { GetVaultMarketDcmOptionsInputResponseGridCall, GetVaultMarketDcmOptionsInputResponseGridCallFromJSON, GetVaultMarketDcmOptionsInputResponseGridCallToJSON } from './GetVaultMarketDcmOptionsInputResponseGridCall.ts';
export interface GetVaultMarketDcmOptionsInputResponseListed {
	symbol: string;
	optionType?: GetVaultMarketDcmOptionsInputResponseListedOptionTypeEnum;
	strike?: number | null;
	expiry?: string | null;
	underlying?: string | null;
	greeks?: GetVaultMarketDcmOptionsInputResponseGridCall | null;
}
export enum GetVaultMarketDcmOptionsInputResponseListedOptionTypeEnum {
	Put = 'put',
	Call = 'call'
}
export function GetVaultMarketDcmOptionsInputResponseListedFromJSON(json: any): GetVaultMarketDcmOptionsInputResponseListed {
	return GetVaultMarketDcmOptionsInputResponseListedFromJSONTyped(json, false);
}
export function GetVaultMarketDcmOptionsInputResponseListedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmOptionsInputResponseListed {
	if (json == null) return json;
	return {
		'symbol': json['symbol'],
		'optionType': json['optionType'] ?? undefined,
		'strike': json['strike'] ?? undefined,
		'expiry': json['expiry'] ?? undefined,
		'underlying': json['underlying'] ?? undefined,
		'greeks': !exists(json, 'greeks') ? undefined : GetVaultMarketDcmOptionsInputResponseGridCallFromJSON(json['greeks']),
	};
}
export function GetVaultMarketDcmOptionsInputResponseListedToJSON(value?: GetVaultMarketDcmOptionsInputResponseListed | null): any {
	if (value == null) return value;
	return {
		'symbol': value.symbol,
		'optionType': value.optionType,
		'strike': value.strike,
		'expiry': value.expiry,
		'underlying': value.underlying,
		'greeks': GetVaultMarketDcmOptionsInputResponseGridCallToJSON(value.greeks),
	};
}
