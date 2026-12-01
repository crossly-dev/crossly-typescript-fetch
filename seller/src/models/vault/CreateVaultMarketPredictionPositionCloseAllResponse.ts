import { CreateVaultMarketPredictionPositionCloseAllResponseResultsItem, CreateVaultMarketPredictionPositionCloseAllResponseResultsItemFromJSON, CreateVaultMarketPredictionPositionCloseAllResponseResultsItemToJSON } from './CreateVaultMarketPredictionPositionCloseAllResponseResultsItem.ts';
export interface CreateVaultMarketPredictionPositionCloseAllResponse {
	closed: number;
	results: Array<CreateVaultMarketPredictionPositionCloseAllResponseResultsItem>;
}
export function CreateVaultMarketPredictionPositionCloseAllResponseFromJSON(json: any): CreateVaultMarketPredictionPositionCloseAllResponse {
	return CreateVaultMarketPredictionPositionCloseAllResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketPredictionPositionCloseAllResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionPositionCloseAllResponse {
	if (json == null) return json;
	return {
		'closed': json['closed'],
		'results': ((json['results'] as Array<any>).map(CreateVaultMarketPredictionPositionCloseAllResponseResultsItemFromJSON)),
	};
}
export function CreateVaultMarketPredictionPositionCloseAllResponseToJSON(value?: CreateVaultMarketPredictionPositionCloseAllResponse | null): any {
	if (value == null) return value;
	return {
		'closed': value.closed,
		'results': ((value.results as Array<any>).map(CreateVaultMarketPredictionPositionCloseAllResponseResultsItemToJSON)),
	};
}
