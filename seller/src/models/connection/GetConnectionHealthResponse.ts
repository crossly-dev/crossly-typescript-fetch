import { GetConnectionHealthResponseAccounts, GetConnectionHealthResponseAccountsFromJSON, GetConnectionHealthResponseAccountsToJSON } from './GetConnectionHealthResponseAccounts.ts';
import { GetConnectionHealthResponseExtension, GetConnectionHealthResponseExtensionFromJSON, GetConnectionHealthResponseExtensionToJSON } from './GetConnectionHealthResponseExtension.ts';
export interface GetConnectionHealthResponse {
	extension: GetConnectionHealthResponseExtension;
	accounts: Array<GetConnectionHealthResponseAccounts>;
	generatedAt: string;
}
export function GetConnectionHealthResponseFromJSON(json: any): GetConnectionHealthResponse {
	return GetConnectionHealthResponseFromJSONTyped(json, false);
}
export function GetConnectionHealthResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionHealthResponse {
	if (json == null) return json;
	return {
		'extension': GetConnectionHealthResponseExtensionFromJSON(json['extension']),
		'accounts': ((json['accounts'] as Array<any>).map(GetConnectionHealthResponseAccountsFromJSON)),
		'generatedAt': json['generatedAt'],
	};
}
export function GetConnectionHealthResponseToJSON(value?: GetConnectionHealthResponse | null): any {
	if (value == null) return value;
	return {
		'extension': GetConnectionHealthResponseExtensionToJSON(value.extension),
		'accounts': ((value.accounts as Array<any>).map(GetConnectionHealthResponseAccountsToJSON)),
		'generatedAt': value.generatedAt,
	};
}
