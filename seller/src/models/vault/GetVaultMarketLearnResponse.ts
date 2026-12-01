import { GetVaultMarketLearnResponseConcepts, GetVaultMarketLearnResponseConceptsFromJSON, GetVaultMarketLearnResponseConceptsToJSON } from './GetVaultMarketLearnResponseConcepts.ts';
import { GetVaultMarketLearnResponsePins, GetVaultMarketLearnResponsePinsFromJSON, GetVaultMarketLearnResponsePinsToJSON } from './GetVaultMarketLearnResponsePins.ts';
export interface GetVaultMarketLearnResponse {
	concepts: Array<GetVaultMarketLearnResponseConcepts>;
	passed: number;
	total: number;
	pins: GetVaultMarketLearnResponsePins;
}
export function GetVaultMarketLearnResponseFromJSON(json: any): GetVaultMarketLearnResponse {
	return GetVaultMarketLearnResponseFromJSONTyped(json, false);
}
export function GetVaultMarketLearnResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLearnResponse {
	if (json == null) return json;
	return {
		'concepts': ((json['concepts'] as Array<any>).map(GetVaultMarketLearnResponseConceptsFromJSON)),
		'passed': json['passed'],
		'total': json['total'],
		'pins': GetVaultMarketLearnResponsePinsFromJSON(json['pins']),
	};
}
export function GetVaultMarketLearnResponseToJSON(value?: GetVaultMarketLearnResponse | null): any {
	if (value == null) return value;
	return {
		'concepts': ((value.concepts as Array<any>).map(GetVaultMarketLearnResponseConceptsToJSON)),
		'passed': value.passed,
		'total': value.total,
		'pins': GetVaultMarketLearnResponsePinsToJSON(value.pins),
	};
}
